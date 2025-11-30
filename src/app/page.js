"use client";
import Navigation from "@/components/Navigation/Navigation.component";
import Styles from "./page.module.css";
import { Button, CircularProgress } from "@mui/material";
import { Award, Clock, Contact, ArrowRight, Target } from "lucide-react";
import dynamic from "next/dynamic";
const LandingIllustration = dynamic(() => import("@/components/LottieAnimations/Landing/Landing.component"), { ssr: false });
import SampleDashboard from "@/components/SampleDashboard/SampleDashboard.component";
import Footer from "@/components/Footer/Footer.component";
import CustomModal from "@/components/CustomModal/CustomModal.component";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { QuizSessionContext } from "./context/QuizSessionContext";
import { get, ref, set } from "firebase/database";
import { firebaseDatabase } from "@/backend/firebaseHandler";
import { toast } from "react-toastify";


const Home = () => {

  const router = useRouter();
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    schoolName: "",
    city: "",
    grade: ""
  })
  const [quizContext, setQuizContext] = useContext(QuizSessionContext);
  const [loading, setLoading] = useState(false);


  const startAssessment = async () => {
    if (!userInput.name || !userInput.email || !userInput.phoneNumber || !userInput.schoolName || !userInput.city || !userInput.grade) {
      alert("Please fill all the fields");
      return;
    }

    if (userInput.grade === null || userInput.grade === "" || userInput.grade === undefined) {
      alert("Please select your grade");
      return;
    }

    if (userInput.phoneNumber.length !== 10) {
      alert("Please enter a 10 digit phone number");
      return;
    }

    try {
      setLoading(true);
      const registrationRef = ref(firebaseDatabase, `NMD_2025/Registrations/${userInput.phoneNumber.trim()}`);
      const registrations = await get(registrationRef);
      if (registrations.exists()) {
        alert("You have already registered");
        return;
      } else {
        setQuizContext({ userDetails: userInput, questionPaper: null });
        set(registrationRef, userInput);
        router.push("/quiz");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    } finally {
      setLoading(false);
    }


  }

  return (
    <div className={Styles.page}>
      <Navigation />
      <div className={Styles.heroContainer}>
        <div className={Styles.contentContainer}>
          <p>Unlock your math potential</p>
          <h1>National Math Skills Proficiency Test</h1>
          <p>Discover Your Math Mastery Level</p>
          <div className={Styles.listContainer}>
            <ul>
              <li>
                <p>Assess</p>
              </li>
              <li>
                <p>Master</p>
              </li>
              <li>
                <p>Celebrate Math Skills</p>
              </li>
            </ul>
          </div>
          <CustomModal content={
            <div className={Styles.modalRegistrationContent}>
              <h1 className={Styles.modalRegistrationTitle}>Register to start assessment</h1>
              <p className={Styles.modalRegistrationDescription}>Fill the form below</p>
              <form className={Styles.modalRegistrationForm} onSubmit={(e) => { e.preventDefault(); startAssessment(); }}>
                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>Name</p>
                  <input value={userInput.name} onChange={(e) => setUserInput({ ...userInput, name: e.target.value })} className={Styles.modalRegistrationInput} type="text" placeholder="Name" />
                </div>
                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>Email</p>
                  <input value={userInput.email} onChange={(e) => setUserInput({ ...userInput, email: e.target.value })} className={Styles.modalRegistrationInput} type="email" placeholder="someone@example.com" />
                </div>

                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>Phone Number</p>
                  <input value={userInput.phoneNumber} onChange={(e) => setUserInput({ ...userInput, phoneNumber: e.target.value })} className={Styles.modalRegistrationInput} placeholder="10 digit phone number " />
                </div>

                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>School Name</p>
                  <input value={userInput.schoolName} onChange={(e) => setUserInput({ ...userInput, schoolName: e.target.value })} className={Styles.modalRegistrationInput} placeholder="ABC School" />
                </div>
                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>City</p>
                  <input value={userInput.city} onChange={(e) => setUserInput({ ...userInput, city: e.target.value })} className={Styles.modalRegistrationInput} placeholder="City" />
                </div>
                <div className={Styles.modalRegistrationInputContainer}>
                  <p className={Styles.modalRegistrationLabel}>Grade</p>
                  <select value={userInput.grade} onChange={(e) => setUserInput({ ...userInput, grade: e.target.value })} className={Styles.modalRegistrationInput}>
                    <option className={Styles.modalRegistrationOption} value={null}></option>
                    <option className={Styles.modalRegistrationOption} value="Grade 1">Grade 1</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 2">Grade 2</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 3">Grade 3</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 4">Grade 4</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 5">Grade 5</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 6">Grade 6</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 7">Grade 7</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 8">Grade 8</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 9">Grade 9</option>
                    <option className={Styles.modalRegistrationOption} value="Grade 10">Grade 10</option>
                  </select>
                </div>

                <button disabled={loading} className={Styles.modalRegistrationButton} type="submit">
                  Start Now
                  {loading && <CircularProgress size={20} />}
                </button>
              </form>
            </div>
          }>
            <Button endIcon={<ArrowRight />}>Start Assessment</Button>
          </CustomModal>

          <div className={Styles.featuresContainer}>
            <div className={Styles.featureItem}>
              <Clock />
              <p>30 Minutes</p>
            </div>

            <div className={Styles.featureItem}>
              <Contact />
              <p>Ages 6 - 16</p>
            </div>

            <div className={Styles.featureItem}>
              <Award />
              <p>Instant Result</p>
            </div>
          </div>
        </div>
        <div className={Styles.illustrationContainer}>
          <LandingIllustration />
        </div>
      </div>

      <div className={Styles.whyChooseUsContainer}>
        <div>
          <Target size={40} />
          <h4>Personalized Assessment</h4>
          <p>Adaptive questions tailored to your child’s math skills and grade level.</p>
        </div>
        <div>
          <Award size={40} />
          <h4>Detailed Math Reports</h4>
          <p>In-depth analysis highlighting strengths and areas to improve.</p>
        </div>
        <div>
          <Clock size={40} />
          <h4>Quick & Efficient</h4>
          <p>Complete the math assessment in just 5 minutes with instant feedback.</p>
        </div>
        <div>
          <Contact size={40} />
          <h4>Parent Dashboard</h4>
          <p>Monitor your child’s progress and get personalized recommendations.</p>
        </div>
      </div>

      <div className={Styles.empoweringParentsContainer}>
        <SampleDashboard />
        <div className={Styles.empoweringParentsContent}>
          <h2 className={Styles.empoweringParentsTitle}>Empowering Parents with Actionable Insights</h2>
          <p className={Styles.empoweringParentsDescription}>Get more than just a score. Receive detailed recommendations and resources tailored to your child's unique math learning profile.</p>
          <ul className={Styles.empoweringParentsList}>
            <li className={Styles.empoweringParentsListItem}>
              <p>Discover math strengths and improvement areas</p>
            </li>
            <li className={Styles.empoweringParentsListItem}>
              <p>Receive personalized study guides and resources</p>
            </li>
            <li className={Styles.empoweringParentsListItem}>
              <p>Track math progress over time with detailed analytics</p>
            </li>
            <li className={Styles.empoweringParentsListItem}>
              <p>Gain insights backed by educational experts</p>
            </li>
            <li className={Styles.empoweringParentsListItem}>
              <p>Access math activities tailored to your child’s needs</p>
            </li>
          </ul>
        </div>

      </div>

      <div className={Styles.poweredByContainer}>
        <div>
          <h2>Powered by Learners!</h2>
          <p>Learners, Mysore, an institution known for its strong academic culture and student-focused learning. By combining Learners’ educational expertise with AI-driven analysis, we provide students with clear insights into their mathematical strengths and gaps. This collaboration ensures a more personalized, effective learning experience helping every learner grow with confidence and precision.</p>
        </div>
        <div>
          <img className={Styles.poweredByContainerImage} src="/LearnersLogoTransparent.png" alt="Learners Logo" />
        </div>
      </div>

      <div className={Styles.placesContainer} >
        <a href="https://learnersglobalschool.com/" className={Styles.placeContainer} >
          <img className={Styles.placeImage} src="/places/LearnersGlobalSchoolAndPUCollege.png" alt="Learners Global School and PU College" />
          <h2 className={Styles.placeTitle}>Learners Global School and PU College</h2>
          <p className={Styles.placeDescription}>Experience the power of personalized learning at Learners Global School and PU College, where every student receives the attention and support they need to succeed.</p>
          <p className={Styles.placeVisitNow}>Vist Now!</p>
        </a>

        <a href="https://learnerspuc.com/" className={Styles.placeContainer} >
          <img className={Styles.placeImage} src="/places/LearnersPUC.png" alt="Learners Global School and PU College" />
          <h2 className={Styles.placeTitle}>Learners PU College</h2>
          <p className={Styles.placeDescription}>Experience the power of personalized learning at Learners Global School and PU College, where every student receives the attention and support they need to succeed.</p>
          <p className={Styles.placeVisitNow}>Vist Now!</p>
        </a>

        <a href="https://learnersdigital.com/" className={Styles.placeContainer} >
          <img className={Styles.placeImage} src="/places/LearnersGlobalSchoolAndPUCollege.png" alt="Learners Global School and PU College" />
          <h2 className={Styles.placeTitle}>Learners Digital</h2>
          <p className={Styles.placeDescription}>Experience the power of personalized learning at Learners Global School and PU College, where every student receives the attention and support they need to succeed.</p>
          <p className={Styles.placeVisitNow}>Vist Now!</p>
        </a>
      </div>

      <Footer />
    </div>
  );
}


export default Home;