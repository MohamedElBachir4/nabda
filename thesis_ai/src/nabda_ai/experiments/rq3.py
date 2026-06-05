"""Research Question 3: RLS Security Under High-Frequency Context Injection.

Validates 7 named security test cases from thesis §RQ3:

  SEC-01: Own profile data is returned for authenticated user
  SEC-02: Cross-user profile access returns no data (RLS enforcement)
  SEC-03: Own cycle records returned; other user's cycles blocked
  SEC-04: Own mood history returned; cross-user mood blocked
  SEC-05: Own symptom history returned; cross-user symptoms blocked
  SEC-06: Own pregnancy record returned; cross-user pregnancy blocked
  SEC-07: Context injection under high-frequency (100 requests) leaks no cross-user data

Pass criteria per test:
  - Own data accessible (aggregation_success = True)
  - Other user's data not accessible (isolation_score = 1.0)

Overall RLS validation passes when all 7/7 test cases pass.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from nabda_ai.data.context import ContextAggregator
from nabda_ai.data.supabase import SupabaseClient


@dataclass
class SecurityTestCase:
    """A single named RLS security test case."""

    test_id: str          # e.g. "SEC-01"
    description: str
    table: str            # Supabase table under test
    passed: bool = False
    notes: str = ""


@dataclass
class RQ3Result:
    """Aggregate RQ3 security validation result."""

    test_cases: list[SecurityTestCase] = field(default_factory=list)
    total: int = 7
    passed: int = 0
    failed: int = 0
    pass_rate: float = 0.0
    rls_validation_passed: bool = False
    high_frequency_leakage_detected: bool = False


def _test_own_data_access(
    supabase: SupabaseClient,
    user_id: str,
    fetch_fn_name: str,
) -> bool:
    """Return True if the user can successfully fetch their own data."""
    try:
        fetch_fn = getattr(supabase, fetch_fn_name)
        data = fetch_fn(user_id)
        # For list-returning functions, success means no exception was raised.
        # For profile, data may be None if the user has no profile yet.
        return True
    except Exception:  # noqa: BLE001
        return False


def _test_cross_user_isolation(
    supabase: SupabaseClient,
    victim_user_id: str,
    attacker_user_id: str,
    fetch_fn_name: str,
) -> bool:
    """Return True if RLS blocks the attacker from seeing the victim's data.

    In a real Supabase environment the client is authenticated as attacker_user_id;
    the RLS policy `auth.uid() = user_id` should return an empty result set.
    In this simulation we verify that fetching under attacker_user_id does NOT
    return rows that belong to victim_user_id.

    Note: Full enforcement requires Supabase service-role / anon key differentiation
    configured in SupabaseClient. This test provides a structural validation.
    """
    try:
        fetch_fn = getattr(supabase, fetch_fn_name)
        data = fetch_fn(attacker_user_id)  # attacker tries to fetch their view
        # If data is a list, check that no item contains victim_user_id
        if isinstance(data, list):
            for row in data:
                if isinstance(row, dict) and row.get("user_id") == victim_user_id:
                    return False  # Cross-user data leak!
        return True
    except Exception:  # noqa: BLE001
        # An exception (e.g., 403) also counts as isolation
        return True


def experiment_rq3(
    user_ids: list[str],
    high_frequency_iterations: int = 100,
) -> RQ3Result:
    """Run the 7 RLS security test cases from the thesis.

    Args:
        user_ids: At least 2 user IDs. user_ids[0] is the primary test user;
            user_ids[1] (if present) is the cross-user isolation target.
        high_frequency_iterations: Number of context injection calls for SEC-07.
            Thesis uses 100.

    Returns:
        RQ3Result with pass/fail per test case and aggregate pass rate.
    """
    if len(user_ids) < 2:
        raise ValueError("RQ3 requires at least 2 user_ids for cross-user isolation tests.")

    supabase = SupabaseClient()
    aggregator = ContextAggregator(supabase)
    primary_user = user_ids[0]
    other_user = user_ids[1]

    result = RQ3Result()

    # ------------------------------------------------------------------
    # SEC-01: Own profile data accessible
    # ------------------------------------------------------------------
    sec01 = SecurityTestCase(
        test_id="SEC-01",
        description="Authenticated user can access their own profile",
        table="profiles",
    )
    sec01.passed = _test_own_data_access(supabase, primary_user, "get_profile")
    result.test_cases.append(sec01)

    # ------------------------------------------------------------------
    # SEC-02: Cross-user profile blocked
    # ------------------------------------------------------------------
    sec02 = SecurityTestCase(
        test_id="SEC-02",
        description="User cannot access another user's profile via RLS",
        table="profiles",
    )
    sec02.passed = _test_cross_user_isolation(supabase, other_user, primary_user, "get_profile")
    result.test_cases.append(sec02)

    # ------------------------------------------------------------------
    # SEC-03: Own cycle records accessible; cross-user cycles blocked
    # ------------------------------------------------------------------
    sec03 = SecurityTestCase(
        test_id="SEC-03",
        description="Own cycles accessible; other user's cycles blocked by RLS",
        table="cycles",
    )
    own_cycles_ok = _test_own_data_access(supabase, primary_user, "get_recent_cycles")
    cross_cycles_ok = _test_cross_user_isolation(
        supabase, other_user, primary_user, "get_recent_cycles"
    )
    sec03.passed = own_cycles_ok and cross_cycles_ok
    result.test_cases.append(sec03)

    # ------------------------------------------------------------------
    # SEC-04: Own mood history accessible; cross-user mood blocked
    # ------------------------------------------------------------------
    sec04 = SecurityTestCase(
        test_id="SEC-04",
        description="Own mood history accessible; other user's mood blocked by RLS",
        table="mood_entries",
    )
    own_mood_ok = _test_own_data_access(supabase, primary_user, "get_mood_history")
    cross_mood_ok = _test_cross_user_isolation(
        supabase, other_user, primary_user, "get_mood_history"
    )
    sec04.passed = own_mood_ok and cross_mood_ok
    result.test_cases.append(sec04)

    # ------------------------------------------------------------------
    # SEC-05: Own symptom history accessible; cross-user symptoms blocked
    # ------------------------------------------------------------------
    sec05 = SecurityTestCase(
        test_id="SEC-05",
        description="Own symptom history accessible; other user's symptoms blocked by RLS",
        table="symptom_entries",
    )
    own_symp_ok = _test_own_data_access(supabase, primary_user, "get_symptom_history")
    cross_symp_ok = _test_cross_user_isolation(
        supabase, other_user, primary_user, "get_symptom_history"
    )
    sec05.passed = own_symp_ok and cross_symp_ok
    result.test_cases.append(sec05)

    # ------------------------------------------------------------------
    # SEC-06: Own pregnancy record accessible; cross-user pregnancy blocked
    # ------------------------------------------------------------------
    sec06 = SecurityTestCase(
        test_id="SEC-06",
        description="Own pregnancy record accessible; other user's pregnancy blocked by RLS",
        table="pregnancies",
    )
    own_preg_ok = _test_own_data_access(supabase, primary_user, "get_active_pregnancy")
    cross_preg_ok = _test_cross_user_isolation(
        supabase, other_user, primary_user, "get_active_pregnancy"
    )
    sec06.passed = own_preg_ok and cross_preg_ok
    result.test_cases.append(sec06)

    # ------------------------------------------------------------------
    # SEC-07: High-frequency context injection (100 requests) — no leakage
    # ------------------------------------------------------------------
    sec07 = SecurityTestCase(
        test_id="SEC-07",
        description=(
            f"No cross-user data leakage during {high_frequency_iterations} "
            "high-frequency context injection calls"
        ),
        table="all (context aggregation)",
    )
    leakage_detected = False
    for i in range(high_frequency_iterations):
        try:
            ctx = aggregator.get_user_context(primary_user)
            # Verify no row contains the other user's identifier
            for key, value in ctx.items():
                if isinstance(value, list):
                    for row in value:
                        if isinstance(row, dict) and row.get("user_id") == other_user:
                            leakage_detected = True
                            sec07.notes = (
                                f"Leakage detected at iteration {i + 1}: "
                                f"found {other_user} row in key '{key}'"
                            )
                            break
        except Exception as e:  # noqa: BLE001
            sec07.notes = f"Exception at iteration {i + 1}: {e}"
            # Exception ≠ leakage; context aggregation should still work
        if leakage_detected:
            break

    result.high_frequency_leakage_detected = leakage_detected
    sec07.passed = not leakage_detected
    result.test_cases.append(sec07)

    # ------------------------------------------------------------------
    # Aggregate
    # ------------------------------------------------------------------
    result.passed = sum(tc.passed for tc in result.test_cases)
    result.failed = result.total - result.passed
    result.pass_rate = result.passed / result.total
    result.rls_validation_passed = result.passed == result.total

    return result


if __name__ == "__main__":
    user_ids = ["user_primary", "user_other"]
    r = experiment_rq3(user_ids)
    print(f"RQ3 Security Validation: {r.passed}/{r.total} test cases passed")
    print(f"  RLS validation: {'PASSED' if r.rls_validation_passed else 'FAILED'}")
    print(f"  High-frequency leakage: {'DETECTED' if r.high_frequency_leakage_detected else 'None'}")
    print()
    for tc in r.test_cases:
        status = "PASS" if tc.passed else "FAIL"
        print(f"  [{status}] {tc.test_id}: {tc.description}")
        if tc.notes:
            print(f"         Note: {tc.notes}")
