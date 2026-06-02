"""Pregnancy week-by-week data dictionary helper."""

def get_week_data(week: int) -> dict:
    """Get recommendations and baby developmental milestones for a given pregnancy week.

    Args:
        week: Current pregnancy week (1-42)

    Returns:
        Dictionary containing milestones and recommendations
    """
    # Safeguard the week boundaries
    week = max(1, min(42, week))
    
    # Define week developmental details
    if week <= 4:
        milestone = "The blastocyst implants in the uterine wall. Early cellular development begins."
        recommendation = "Begin taking prenatal vitamins, specifically folic acid. Schedule a doctor's appointment."
    elif week <= 8:
        milestone = "The baby's heart begins to beat, and limb buds (arms and legs) start forming."
        recommendation = "Avoid unpasteurized foods, raw fish, and limit caffeine intake. Rest as needed to combat early fatigue."
    elif week <= 12:
        milestone = "Major organs have formed, and the baby starts moving, though you can't feel it yet."
        recommendation = "Stay hydrated and eat small, frequent meals to help mitigate morning sickness."
    elif week <= 16:
        milestone = "The baby's sex may be identifiable via ultrasound. Reflexes like sucking are developing."
        recommendation = "Look into comfortable clothing options as your body changes. Maintain regular low-impact exercise."
    elif week <= 20:
        milestone = "The baby is about the size of a banana. Quickening (first movements) is commonly felt."
        recommendation = "Schedule the mid-pregnancy anatomy ultrasound scan. Continue balanced nutritional intake."
    elif week <= 24:
        milestone = "Taste buds are developing, and the baby's lungs are forming surfactant for future breathing."
        recommendation = "Stay active, monitor for swelling, and take regular walks to support circulation."
    elif week <= 28:
        milestone = "The baby can open and close their eyes, and is responsive to sounds outside the womb."
        recommendation = "Complete the glucose screening test for gestational diabetes. Sleep on your side."
    elif week <= 32:
        milestone = "Bones are fully developed, though still soft, and the baby is gaining fat rapidly."
        recommendation = "Prepare your hospital bag and draft a birth plan. Attend prenatal education classes."
    elif week <= 36:
        milestone = "The baby is fully formed and is likely positioning head-down in preparation for birth."
        recommendation = "Increase the frequency of prenatal visits. Practice breathing exercises and pelvic floor stretches."
    else:
        milestone = "The baby is full-term and ready to be born. Growth slows down as space becomes limited."
        recommendation = "Monitor contraction frequency, rest as much as possible, and watch for labor signs."

    return {
        "week": week,
        "developmental_milestone": milestone,
        "clinical_recommendation": recommendation,
    }
