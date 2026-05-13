import { TouchableOpacity } from "react-native";
import { styles } from "./styles";
export default LikeButton = () => {
  const [likes, setLikes] = useState(0);
  const handlePress = () => {
    setLikes((prevlikes) => prevlikes + 1);
    console.log(likes);
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.button}>
      <Text style={styles.text}> S2 Like ({likes})</Text>
    </TouchableOpacity>
  );
};
