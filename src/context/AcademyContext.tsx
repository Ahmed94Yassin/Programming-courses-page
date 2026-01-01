import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { coursesData, quizzesData, Course, Quiz, QuizResult, Message, User } from '@/data/academyData';

interface AcademyContextType {
  // User state
  user: User | null;
  login: (email: string, password: string, username?: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  
  // Data
  courses: Course[];
  quizzes: Record<number, Quiz>;
  
  // Progress & Enrollment
  progress: Record<number, number>;
  enrolledCourses: number[];
  enrollCourse: (courseId: number) => void;
  
  // Quiz
  quizResults: Record<number, QuizResult>;
  saveQuizResult: (courseId: number, result: QuizResult) => void;
  
  // Messages
  messages: Message[];
  addMessage: (message: Message) => void;
  
  // Navigation
  currentPage: string;
  navigate: (page: string) => void;
  
  // UI State
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  isCourseModalOpen: boolean;
  setIsCourseModalOpen: (open: boolean) => void;
  selectedCourseId: number | null;
  setSelectedCourseId: (id: number | null) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

const AcademyContext = createContext<AcademyContextType | undefined>(undefined);

export const useAcademy = () => {
  const context = useContext(AcademyContext);
  if (!context) {
    throw new Error('useAcademy must be used within AcademyProvider');
  }
  return context;
};

interface AcademyProviderProps {
  children: ReactNode;
}

export const AcademyProvider: React.FC<AcademyProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<Record<number, number>>({});
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);
  const [quizResults, setQuizResults] = useState<Record<number, QuizResult>>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load saved data on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('academyUser');
    const savedProgress = localStorage.getItem('academyProgress');
    const savedQuizResults = localStorage.getItem('academyQuizResults');
    const savedMessages = localStorage.getItem('academyMessages');
    const savedEnrolled = localStorage.getItem('academyEnrolled');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedProgress) setProgress(JSON.parse(savedProgress));
    if (savedQuizResults) setQuizResults(JSON.parse(savedQuizResults));
    if (savedMessages) setMessages(JSON.parse(savedMessages));
    if (savedEnrolled) setEnrolledCourses(JSON.parse(savedEnrolled));
  }, []);

  const login = (email: string, password: string, username?: string): boolean => {
    const savedUsers = JSON.parse(localStorage.getItem('academyUsers') || '[]');
    const foundUser = savedUsers.find((u: any) => u.email === email.toLowerCase() && u.password === password);
    
    if (foundUser) {
      const loggedInUser: User = {
        username: foundUser.username || foundUser.name || username || email.split('@')[0],
        email: foundUser.email,
        joined: foundUser.joined
      };
      setUser(loggedInUser);
      localStorage.setItem('academyUser', JSON.stringify(loggedInUser));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const savedUsers = JSON.parse(localStorage.getItem('academyUsers') || '[]');
    const exists = savedUsers.find((u: any) => u.email === email.toLowerCase());
    
    if (exists) return false;

    const newUser = {
      name,
      username: name,
      email: email.toLowerCase(),
      password,
      joined: new Date().toISOString()
    };
    savedUsers.push(newUser);
    localStorage.setItem('academyUsers', JSON.stringify(savedUsers));

    const loggedInUser: User = {
      username: newUser.username,
      email: newUser.email,
      joined: newUser.joined
    };
    setUser(loggedInUser);
    localStorage.setItem('academyUser', JSON.stringify(loggedInUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('academyUser');
    setCurrentPage('home');
  };

  const enrollCourse = (courseId: number) => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }

    // Add to enrolled if not already
    if (!enrolledCourses.includes(courseId)) {
      const newEnrolled = [...enrolledCourses, courseId];
      setEnrolledCourses(newEnrolled);
      localStorage.setItem('academyEnrolled', JSON.stringify(newEnrolled));
    }

    // Simulate progress
    const currentProgress = progress[courseId] || 0;
    const increment = Math.floor(Math.random() * 15) + 10;
    const newProgress = { ...progress, [courseId]: Math.min(currentProgress + increment, 100) };
    setProgress(newProgress);
    localStorage.setItem('academyProgress', JSON.stringify(newProgress));
  };

  const saveQuizResult = (courseId: number, result: QuizResult) => {
    const newResults = { ...quizResults, [courseId]: result };
    setQuizResults(newResults);
    localStorage.setItem('academyQuizResults', JSON.stringify(newResults));
  };

  const addMessage = (message: Message) => {
    const newMessages = [...messages, message];
    setMessages(newMessages);
    localStorage.setItem('academyMessages', JSON.stringify(newMessages));
  };

  const navigate = (page: string) => {
    const cleanPage = page.replace('#', '');
    if (['dashboard', 'quiz'].includes(cleanPage) && !user) {
      setIsLoginModalOpen(true);
      return;
    }
    setCurrentPage(cleanPage);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AcademyContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        courses: coursesData,
        quizzes: quizzesData,
        progress,
        enrolledCourses,
        enrollCourse,
        quizResults,
        saveQuizResult,
        messages,
        addMessage,
        currentPage,
        navigate,
        isLoginModalOpen,
        setIsLoginModalOpen,
        isCourseModalOpen,
        setIsCourseModalOpen,
        selectedCourseId,
        setSelectedCourseId,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};