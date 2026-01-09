import { StyleSheet, Text, View, TextInput, Pressable, FlatList } from 'react-native'
import React,{useState} from 'react'
import { useSelector,useDispatch } from 'react-redux';
import { addtodo,removetodo } from '../redux/todoAction';
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { faPlus,faCheck} from "@fortawesome/free-solid-svg-icons";

const Todoscreen = () => {
  const [text,setText]=useState('');
  const dispatch=useDispatch();

  const addButton=()=>{
    if(text){
      dispatch(addtodo(text));
      setText('');
    }
  }

  const todos=useSelector((state:any)=>state.todos)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TodoApp</Text>
      <View style={styles.row}>
        <TextInput placeholder='Enter text' value={text} onChangeText={setText} style={styles.textfield}
        />
        <Pressable onPress={addButton} style={styles.addbutton}>
          <FontAwesomeIcon icon={faPlus} size={20} color="#fff" />
        </Pressable>
      </View>
      <FlatList data={todos} style={styles.listing} contentContainerStyle={styles.listContent} keyExtractor={(item)=>item.id} renderItem={({item})=>(
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item.title}</Text>
            <Pressable onPress={()=>dispatch(removetodo(item.id))}>
              <FontAwesomeIcon icon={faCheck} size={20} color="#4CAF50"/>
          </Pressable>
          </View>
        )}
      />
    </View>
  )
}

export default Todoscreen;
const styles = StyleSheet.create({
  container:{
    flex:1,
    paddingTop:40,
    backgroundColor:'#f5f5f5'
  },
  title:{
    fontSize:26,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:20,
  },
  row:{
    flexDirection:'row',
    alignItems:'center',
    paddingHorizontal:20,
    marginBottom:20,
  },
  textfield:{
    flex:1,
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius:8,
    paddingHorizontal:12,
    height:45,
    backgroundColor:'#fff',
  },
  addbutton:{
    marginLeft:10,
    width:45,
    height:45,
    borderRadius:8,
    backgroundColor:'#4CAF50',
    alignItems:'center',
    justifyContent:'center',
  },
  listing:{
    flex:1,
  },
  listContent:{
    paddingHorizontal:20,
    paddingBottom:20,
  },
  todoItem:{
    backgroundColor:'#fff',
    padding:14,
    borderRadius:10,
    marginBottom:10,
    elevation:2,
    flexDirection:'row',
    justifyContent:'space-between',
  },
  todoText:{
    fontSize:16,
    color:'#333',
  },
});
