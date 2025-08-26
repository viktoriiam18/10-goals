import React from "react";
import {
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRouterLink,
  IonRow,
  IonText,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
//import YouTubeEmbed from "../../components/YouTubeEmbed/YouTubeEmbed";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const UserGuide = () => {
  //const videoId = "dQw4w9WgXcQ"; // Replace with the actual video ID

  return (
    <IonPage>
      <Header headerTitle="User Guide" />
      <IonContent className="ion-padding">
        <IonGrid>
          <IonRow>
            <IonCol>
              <IonText>
                <h2>The Exercise: Writing Down 10 Goals</h2>
                <p>
                  A powerful exercise to harness the benefits of goal setting is
                  to write down 10 goals every day using the present tense and
                  specifying a target date for each goal. Here’s how to do it:
                </p>
              </IonText>
              <IonList>
                <IonItem>
                  <IonLabel>
                    <h3>1. Use the Present Tense</h3>
                    <p>
                      Write each goal as if you have already achieved it. For
                      example, “I earn $100,000 a year by December 2024.”
                    </p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>2. Specify a Date</h3>
                    <p>
                      Clearly state the month and year by which you aim to
                      achieve each goal.
                    </p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>3. Variety and Flexibility</h3>
                    <p>
                      You don’t need to repeat the same goals every day. While
                      some goals may stay the same, feel free to modify or add
                      new goals as you see fit.
                    </p>
                  </IonLabel>
                </IonItem>
              </IonList>
              <IonButton color="secondary" expand="block">
                <IonRouterLink
                  routerLink="/home"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  Set Up Your Goals
                </IonRouterLink>
              </IonButton>
              <IonText>
                <p>
                  This exercise reinforces your goals daily, keeps them at the
                  forefront of your mind, and continually motivates you to take
                  action towards achieving them.
                </p>
                <p>
                  By setting clear, well-defined goals and consistently working
                  towards them, you can unlock your full potential and create
                  the life you desire. Start today by writing down your 10
                  goals, and watch as you make progress towards achieving your
                  dreams.
                </p>
              </IonText>
            </IonCol>
          </IonRow>
        </IonGrid>
        {/*<IonGrid>
          <IonRow>
            <IonCol>
              {" "}
              <YouTubeEmbed videoId={videoId} />
            </IonCol>
          </IonRow>
        </IonGrid>*/}
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default UserGuide;
