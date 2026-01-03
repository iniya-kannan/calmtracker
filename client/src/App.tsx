import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/auth-context";
import ProtectedRoute from "@/components/protected-route";
import ErrorBoundaryWrapper from "@/components/error-boundary";
import Dashboard from "@/pages/dashboard";
import ActivityTracker from "@/pages/activity-tracker";
import NutritionLog from "@/pages/nutrition-log";
import SocialTracker from "@/pages/social-tracker";
import ThoughtJournal from "@/pages/thought-journal";
import CBTExercises from "@/pages/cbt-exercises";
import Progress from "@/pages/progress";
import Achievements from "@/pages/achievements";
import Login from "@/pages/login";
import EmailLogin from "@/pages/email-login";
import EmailRegister from "@/pages/email-register";
import NotFound from "@/pages/not-found";
import CounsellorsPage from "@/pages/counsellors";
import CounsellorDetailPage from "@/pages/counsellor-detail";
import VideoCallPage from "@/pages/video-call";
import WellnessStore from "@/pages/wellness-store";
import Cart from "@/pages/cart";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/email-login" component={EmailLogin} />
      <Route path="/register" component={EmailRegister} />
      <Route path="/">
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/activity">
        <ProtectedRoute>
          <ActivityTracker />
        </ProtectedRoute>
      </Route>
      <Route path="/nutrition">
        <ProtectedRoute>
          <NutritionLog />
        </ProtectedRoute>
      </Route>
      <Route path="/social">
        <ProtectedRoute>
          <SocialTracker />
        </ProtectedRoute>
      </Route>
      <Route path="/journal">
        <ProtectedRoute>
          <ThoughtJournal />
        </ProtectedRoute>
      </Route>
      <Route path="/progress">
        <ProtectedRoute>
          <Progress />
        </ProtectedRoute>
      </Route>
      <Route path="/counselling">
        <ProtectedRoute>
          <CounsellorsPage />
        </ProtectedRoute>
      </Route>
      <Route path="/counsellors/:id">
        <ProtectedRoute>
          <CounsellorDetailPage />
        </ProtectedRoute>
      </Route>
      <Route path="/video-call/:id">
        <ProtectedRoute>
          <VideoCallPage />
        </ProtectedRoute>
      </Route>
      <Route path="/cbt-exercises">
        <ProtectedRoute>
          <CBTExercises />
        </ProtectedRoute>
      </Route>
      <Route path="/achievements">
        <ProtectedRoute>
          <Achievements />
        </ProtectedRoute>
      </Route>
      <Route path="/wellness-store">
        <ProtectedRoute>
          <WellnessStore />
        </ProtectedRoute>
      </Route>
      <Route path="/cart">
        <ProtectedRoute>
          <Cart />
        </ProtectedRoute>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ErrorBoundaryWrapper>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ErrorBoundaryWrapper>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
