import React, { useState } from "react";
import * as eva from "@eva-design/eva";

import {
  ApplicationProvider,
  Layout,
  Text,
  Button,
  Input,
  Card,
  CheckBox,
  Toggle,
  List,
  ListItem,
  Avatar,
  ButtonGroup,
} from "@ui-kitten/components";

import { ScrollView, View, StyleSheet } from "react-native";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("react native");
  const [modalVisible, setModalVisible] = useState(false);
  const [progress, setProgress] = useState(60);

  const students = [
    { id: 1, name: "ardit", course: "react-native" },
    { id: 2, name: "sara", course: "javascript" },
    { id: 3, name: "dren", course: "python" },
  ];

  const renderStudentItem = ({ item }) => (
    <ListItem
      title={item.name}
      description={item.course}
      accessoryLeft={() => (
        <Avatar
          size="medium"
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/commons/3/36/Flag_of_Albania.svg",
          }}
        />
      )}
    />
  );

  return (
    <ApplicationProvider {...eva} theme={darkMode ? eva.dark : eva.light}>
      <Layout style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text category="h4" style={styles.mainTitle}>
            Ui kitten Demo App
          </Text>

          <Toggle
            checked={darkMode}   // FIX
            onChange={(checked) => setDarkMode(checked)}   // FIX
            style={styles.spaceBottom}
          >
            {darkMode ? "Dark Mode aktiv" : "light mode aktiv"}
          </Toggle>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              1.Input components
            </Text>

            <Input
            label="emri"
            placeholder="SHkruaj emrin"
            value={name}
            onChangeText={setName}
            style={styles.spaceBottom}
            
            />

              <Input
            label="email"
            placeholder="SHkruaj email"
            value={email}
            onChangeText={setEmail}
            style={styles.spaceBottom}
            
            />
            <Text appearance="hint">
              Vlera e emrit{ name || "asgje ende"}

            </Text>
          </Card>

          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              2.CheckBox
            </Text>

            <CheckBox

            checked={accepted}
            onChange={setAccepted}
            style={styles.spaceBottom}


            
            
            >
              Pranoj kushtet
            </CheckBox>

            <Text appearance="hint">
              Statusi:{accepted ? "ipranuar":"jo i pranuar"}
            </Text>
          </Card>
          <Card style={styles.card}>
            <Text category="h6" style={styles.sectionTitle}>
              3.Zgjedhja e kursit
            </Text>

            <Button style={styles.button} onPress={()=>setSelectedCourse("react native")}>

              react native

            </Button>

            <Button style={styles.button} onPress={()=>setSelectedCourse("java scrip")} appearance="outline">

             java script

            </Button>


            <Button style={styles.button} onPress={()=>setSelectedCourse("python")} status="succes">

              Python

            </Button>

            <Text appearance="hint">Kursi i zgjedhur :{selectedCourse}</Text>


            <Card style={styles.card}>
              <Text category="h6" style={styles.sectionTitle}>
                4.buttons
              </Text>
              <View style={styles.buttonGroup}>
                <Button size="small" style={styles.button} onPress={()=>alert("butoni small u klikua")}>

                  Small

                </Button>

                 <Button status="success" style={styles.button} onPress={()=>alert("succes button")} >

                  Succes

                </Button>

                 <Button status="danger" style={styles.button} onPress={()=>alert("outline button")} appearance="outline">

                  Outline

                </Button>


                

              </View>
            </Card>+

            

          </Card>
        </ScrollView>
      </Layout>
    </ApplicationProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  mainTitle: {
    textAlign: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  card: {
    marginBottom: 12,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  spaceBottom: {
    marginBottom: 12,
  },
  buttonGroup: {
    gap: 10,
  },
  button:{
    marginBottom:10,
  }

});