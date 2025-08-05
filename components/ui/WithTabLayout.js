import { StyleSheet, View, } from 'react-native';
import TabBar from './TabBar';
function WithTabLayout({children ,navigation}){
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {children}
            </View>
            <View style={styles.tabBarWrapper}>
                <TabBar navigation={navigation}/>
            </View>

        </View>
    )
}
export default WithTabLayout;
const styles=StyleSheet.create({
    container:{
        flex:1
    },
    content :{
        flex:1
    },
    tabBarWrapper:{
        position:'absolute',
        bottom:0,
        left:0,
        right:0,
    },
})