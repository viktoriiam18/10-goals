import React, { useEffect } from "react";
import { useState } from "react";
import { motion } from "framer-motion";

import {
  IonContent,
  IonButton,
  IonPage,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import "./Home.css";
import AddGoalForm from "../components/AddGoalForm/AddGoalForm";
import Goal from "../components/Goal/Goal";
import { personCircle, menu } from "ionicons/icons";
import Header from "../components/Header/Header";
import { createAnimation } from "@ionic/react";
import Footer from "../components/Footer/Footer";
import GoalList from "../components/GoalList/GoalList";
import { useHistory } from "react-router";

const Home: React.FC = () => {
  const [goals, setGoals] = useState<any>([]);
  const [todayGoals, setTodayGoals] = useState([]);
  const [goalsSet, setGoalsSet] = useState(false);
  const [showGoals, setShowGoals] = useState(false);
  const [token] = useState(localStorage.getItem("token"));
  const history = useHistory();
  const getRandomX = (index: number) =>
    Math.random() * window.innerWidth + 10 * Math.sin(index);
  const getRandomY = () => Math.random() * window.innerHeight;
  // Array of colors for confetti
  //const confettiColors = ['#ff0000', '#00ff00', '#0000ff', '#ff00ff', '#00ffff', '#ffff00'];
  const confettiColors = [
    "var(--ion-color-primary)",
    "var(--ion-color-secondary)",
    "var(--ion-color-tertiary)",
    "var(--ion-color-success)",
    "var(--ion-color-warning)",
    "var(--ion-color-danger)",
  ];

  if (!token) {
    history.push("/login");
  }

  useEffect(() => {
    const fetchTodayGoals = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://174.138.94.4/api/goals/today", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch today's goals");
        }

        const data = await response.json();

        setTodayGoals(data.goals);
        if (data.goals.length > 0) {
          setGoalsSet(true);
        }
      } catch (error) {
        console.error("Error fetching today's goals", error);
      }
    };

    fetchTodayGoals();
  }, []);

  //handling animations
  useEffect(() => {
    if (goalsSet) {
      setShowGoals(false);
      setTimeout(() => {
        setShowGoals(true);
      }, 3000); // Show the animation for 3 seconds
    }
  }, [goalsSet]);

  const addGoal = (userInput: any) => {
    if (userInput) {
      const newItem = {
        id: Math.random().toString(36).substr(2, 9),
        task: userInput,
      };
      setGoals([...goals, newItem]);
    }
  };

  const removeGoal = (id: any) => {
    setGoals([...goals.filter((goal: any) => goal.id !== id)]);
  };

  const handleSaveGoals = async () => {
    const goalsToSave = goals
      .filter((goal: any) => goal.task.trim() !== "")
      .map((goal: any) => ({ text: goal.task }));
    console.log(goalsToSave);
    // Add logic to make an HTTP request to your Laravel API
    await saveGoals(goalsToSave);
  };

  const saveGoals = async (goalsToSave: any) => {
    console.log(goalsToSave);
    try {
      // Retrieve the token from storage
      const token = localStorage.getItem("token");

      // Check if the token exists
      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await fetch("http://174.138.94.4/api/goals/multiple", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Include the token in the Authorization header
        },
        body: JSON.stringify({ goals: goalsToSave }),
      });

      console.log(response);

      if (!response.ok) {
        throw new Error("Error saving goals");
      }

      const data = await response.json();
      console.log(data.message);
      if (data.message === "Goals saved successfully!") {
        console.log("it is true");
        setGoalsSet(true);
      }
      // Handle success (e.g., show a success message, clear the form)
    } catch (error) {
      console.error("There was an error saving the goals:", error);
      // Handle error (e.g., show an error message)
    }
  };

  return (
    <IonPage id="home-page">
      <Header headerTitle="My 10 Goals" />

      <IonContent className="ion-padding">
        {goalsSet ? (
          showGoals ? (
            <>
              <IonText color="success">
                <p className="text-center all-set-notice">
                  You are all set for today!
                </p>
              </IonText>
              <GoalList goals={todayGoals} />
            </>
          ) : (
            <div>
              <div className="congratulations" style={{ opacity: 1 }}>
                <IonText color="success" className="text-center">
                  <p className="text-center all-set-notice">
                    You are all set for today!
                  </p>
                </IonText>
              </div>
              <div className="congratulations-overlay">
                {Array.from({ length: 100 }).map((_, index) => {
                  const color = confettiColors[index % confettiColors.length]; // Cycle through the colors
                  return (
                    <motion.div
                      key={index}
                      className="confetti"
                      style={{ backgroundColor: color }} // Apply color dynamically
                      initial={{
                        opacity: 1,
                        x: Math.random() * window.innerWidth,
                        y: -50, // Start just above the viewport
                      }}
                      animate={{
                        opacity: 1,
                        x: [null, getRandomX(index), getRandomX(index)], // Wavy horizontal movement
                        y: window.innerHeight + 50, // Move below the viewport
                      }}
                      transition={{
                        duration: 5,
                        delay: Math.random() * 2, // Random delay for more randomness
                        repeat: 1,
                        repeatType: "loop",
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          )
        ) : (
          <>
            <AddGoalForm addGoal={addGoal} />
            {goals.map((goal: any) => {
              return <Goal goal={goal} key={goal.id} removeGoal={removeGoal} />;
            })}
            <IonGrid>
              <IonRow>
                <IonCol>
                  <IonButton
                    expand="block"
                    onClick={handleSaveGoals}
                    disabled={goals.length < 10}
                    color="secondary"
                  >
                    Save Goals
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
          </>
        )}
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default Home;
