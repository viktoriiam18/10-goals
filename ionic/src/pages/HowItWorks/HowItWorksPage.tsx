import React from "react";
import {
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRow,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
//import YouTubeEmbed from "../../components/YouTubeEmbed/YouTubeEmbed";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./HowItWorksPage.css";

const HowItWorksPage = () => {
  //const videoId = "dQw4w9WgXcQ"; // Replace with the actual video ID

  return (
    <IonPage>
      <Header headerTitle="How It Works" />
      <IonContent className="ion-padding">
        <IonTitle>
          Why is the exercise <span className="accent-title">10 goals</span>{" "}
          useful?
        </IonTitle>
        <IonList>
          <IonItem>
            <IonLabel>
              <h2>Clarity and Direction</h2>
              <p>
                Writing down your goals turns vague desires into clear
                objectives, providing direction for your efforts.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Increased Motivation and Commitment</h2>
              <p>
                Setting goals in the present tense with a target date creates
                urgency and solidifies your commitment.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Enhanced Focus and Productivity</h2>
              <p>
                Clearly defined goals help prioritize tasks and focus efforts on
                activities that align with your objectives.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Measurable Progress</h2>
              <p>
                Specific goals with target dates allow you to track progress and
                adjust strategies as needed.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Personal Growth and Self-Improvement</h2>
              <p>
                Working towards goals encourages continuous self-improvement and
                prepares you for future challenges.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Better Time Management</h2>
              <p>
                Clear goals make it easier to manage your time by breaking down
                tasks and allocating time effectively.
              </p>
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <h2>Sense of Purpose and Fulfillment</h2>
              <p>
                Meaningful goals give your life purpose, driving you to pursue
                your dreams and bringing fulfillment.
              </p>
            </IonLabel>
          </IonItem>
        </IonList>
        <IonGrid>
          <IonRow>
            {/*<IonCol>
              {" "}
              <YouTubeEmbed videoId={videoId} />
  </IonCol>*/}
          </IonRow>
        </IonGrid>
      </IonContent>
      <Footer />
    </IonPage>
  );
};

export default HowItWorksPage;
