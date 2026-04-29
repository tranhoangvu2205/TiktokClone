import { Text, View } from "react-native";
import PostListItem from "../../components/PostListItem";
export default function Inbox() {
  return (
    <View>
      <Text className="text-2xl font-bold">
        |<PostListItem />
      </Text>
      
    </View>
  );
}