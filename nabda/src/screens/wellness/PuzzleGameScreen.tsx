import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  Alert 
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { theme } from "../../constants/theme";

const { width } = Dimensions.get("window");
const GRID_SIZE = 3;
const TILE_SIZE = (width - 64) / GRID_SIZE;

type P = { navigation: StackNavigationProp<RootStackParamList, "PuzzleGame"> };

export default function PuzzleGameScreen({ navigation }: P) {
  const [tiles, setTiles] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    shuffle();
  }, []);

  const shuffle = () => {
    // Generate solved state: [1, 2, ..., 8, 0] where 0 is blank
    let newTiles = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => (i + 1) % (GRID_SIZE * GRID_SIZE));
    
    // Simple shuffle (ensure solvable for simplicity we just do random swaps that are valid)
    // For a real 15-puzzle, random shuffle might be unsolvable.
    // Better: start from solved and do random valid moves.
    for (let i = 0; i < 100; i++) {
      const blankIndex = newTiles.indexOf(0);
      const neighbors = getNeighbors(blankIndex);
      const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
      [newTiles[blankIndex], newTiles[randomNeighbor]] = [newTiles[randomNeighbor], newTiles[blankIndex]];
    }
    
    setTiles(newTiles);
    setMoves(0);
  };

  const getNeighbors = (index: number) => {
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;
    const neighbors = [];
    if (row > 0) neighbors.push(index - GRID_SIZE);
    if (row < GRID_SIZE - 1) neighbors.push(index + GRID_SIZE);
    if (col > 0) neighbors.push(index - 1);
    if (col < GRID_SIZE - 1) neighbors.push(index + 1);
    return neighbors;
  };

  const handleTilePress = (index: number) => {
    const blankIndex = tiles.indexOf(0);
    const neighbors = getNeighbors(index);
    
    if (neighbors.includes(blankIndex)) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[blankIndex]] = [newTiles[blankIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(moves + 1);
      
      if (isSolved(newTiles)) {
        Alert.alert("تهانينا! 🎉", "لقد حللتِ الأحجية بنجاح!", [{ text: "رائع", onPress: shuffle }]);
      }
    }
  };

  const isSolved = (currentTiles: number[]) => {
    for (let i = 0; i < currentTiles.length - 1; i++) {
      if (currentTiles[i] !== i + 1) return false;
    }
    return currentTiles[currentTiles.length - 1] === 0;
  };

  return (
    <View style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={{flexDirection:"row-reverse",alignItems:"center",backgroundColor:"#ffffff",paddingHorizontal:16,paddingVertical:10,borderRadius:24,shadowColor:"#E8889A",shadowOffset:{width:0,height:4},shadowOpacity:0.12,shadowRadius:12,elevation:4,alignSelf:"flex-start"}}><Text style={{fontSize:18,color:"#E8889A",marginLeft:8}}>❯</Text><Text style={{fontSize:15,fontWeight:"700",color:"#4B5563"}}>رجوع</Text></View>
        </TouchableOpacity>
        <Text style={s.title}>أحجية الاسترخاء 🧩</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={s.scoreRow}>
        <Text style={s.scoreText}>الحركات: {moves}</Text>
        <TouchableOpacity style={s.resetBtn} onPress={shuffle}>
          <Text style={s.resetTxt}>إعادة البدء 🔄</Text>
        </TouchableOpacity>
      </View>

      <View style={s.grid}>
        {tiles.map((tile, index) => (
          <TouchableOpacity 
            key={index} 
            style={[s.tile, tile === 0 && s.blankTile]} 
            onPress={() => handleTilePress(index)}
            disabled={tile === 0}
          >
            {tile !== 0 && (
              <Text style={s.tileText}>{tile}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.hint}>رتبي الأرقام من 1 إلى 8 بتبديلها مع المربع الفارغ لتصلي لحالة الاسترخاء ✨</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 64 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, marginBottom: 32 },
  backTxt: { color: theme.colors.textSecondary, fontSize: 13 },
  title: { fontSize: 22, fontWeight: "bold", color: theme.colors.textPrimary },
  scoreRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 32, marginBottom: 24 },
  scoreText: { fontSize: 18, color: theme.colors.textPrimary, fontWeight: "600" },
  resetBtn: { padding: 8 },
  resetTxt: { color: theme.colors.primary, fontWeight: "bold" },
  grid: { 
    width: width - 48, 
    height: width - 48, 
    alignSelf: "center", 
    backgroundColor: "white", 
    borderRadius: 20, 
    padding: 8, 
    flexDirection: "row", 
    flexWrap: "wrap",
    ...theme.shadows.md
  },
  tile: { 
    width: TILE_SIZE - 6, 
    height: TILE_SIZE - 6, 
    backgroundColor: theme.colors.primaryLight, 
    borderRadius: 12, 
    margin: 3, 
    justifyContent: "center", 
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.primary
  },
  blankTile: { backgroundColor: "transparent", borderWidth: 0 },
  tileText: { fontSize: 28, fontWeight: "bold", color: theme.colors.primary },
  hint: { padding: 40, textAlign: "center", color: theme.colors.textSecondary, lineHeight: 24, fontSize: 14 },
});
