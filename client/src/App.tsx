import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch } from "wouter";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider, useAuthContext } from "./contexts/AuthContext";
import { UserWelcomeToast } from "./components/UserWelcomeToast";

// Eagerly load only the most-visited pages

import Gateway from "./pages/Gateway";
import { dashboardPathForRole, EXPO_PATH, loginHref } from "@/lib/authDestination";

const Login = lazy(() => import("./pages/Login"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Home = lazy(() => import("./pages/Home"));
const TravelBook = lazy(() => import("./components/book/TravelBook"));

// Lazy-load everything else (code splitting)
const InnovationHub = lazy(() => import("./pages/InnovationHub"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const TeacherDashboard = lazy(() => import("./pages/TeacherDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const JourneyCinema = lazy(() => import("./pages/JourneyCinema"));
const Resources = lazy(() => import("./pages/Resources"));
const WallMode = lazy(() => import("./pages/WallMode"));
const Vote = lazy(() => import("./pages/Vote"));
const ProjectSubmissionPage = lazy(
  () => import("./pages/ProjectSubmissionPage")
);
const SubcategoriesPage = lazy(() => import("./pages/SubcategoriesPage"));
const SubcategoryDetailPage = lazy(
  () => import("./pages/SubcategoryDetailPage")
);
const ChooseRole = lazy(() => import("./pages/ChooseRole"));
// تمت إضافة مسار اللعبة كتحميل متأخر (Lazy-load)
const RestorationGame = lazy(() => import("./components/experiments/restoration/RestorationGame"));
const MangroveLab = lazy(() => import("./components/experiments/mangrove/MangroveLab"));
const MangroveGuardiansMission = lazy(
  () => import("./components/book/worlds/MangroveGuardiansMission")
);
const DubaiEnergyMission = lazy(
  () => import("./components/book/worlds/DubaiEnergyMission")
);
const AbuDhabiWorld = lazy(
  () => import("./components/book/worlds/AbuDhabiWorld")
);
const EcoJourneyPage = lazy(() => import("./pages/EcoJourneyPage"));
// Sustainability missions & gamification (additive)
const Missions = lazy(() => import("./pages/Missions"));
const MissionDetail = lazy(() => import("./pages/MissionDetail"));
const MissionVerification = lazy(() => import("./pages/MissionVerification"));

const Impact = lazy(() => import("./pages/Impact"));
const Explore = lazy(() => import("./pages/Explore"));
const ZoneDetail = lazy(() => import("./pages/ZoneDetail"));

const PageFallback = () => (
  <div className="flex min-h-screen items-center justify-center">
    <p className="text-sm text-stone-600">Loading…</p>
  </div>
);

function DashboardRedirect() {
  const { loading, isAuthenticated, user } = useAuthContext();
  if (loading) return <PageFallback />;
  return <Redirect to={isAuthenticated ? dashboardPathForRole(user?.role) : loginHref("/dashboard")} replace />;
}

function ProtectedExpo() {
  const { loading, isAuthenticated } = useAuthContext();
  if (loading) return <PageFallback />;
  return isAuthenticated ? <Home /> : <Redirect to={loginHref(EXPO_PATH)} replace />;
}

function Router() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Switch>
        <Route path="/" component={Gateway} />
        <Route path={EXPO_PATH} component={ProtectedExpo} />
        <Route path="/login" component={Login} />
        <Route path="/signup" component={SignUp} />
        <Route path="/choose-role" component={ChooseRole} />
        <Route path="/innovation-hub" component={InnovationHub} />
        <Route path="/innovation-hub/:categorySlug" component={InnovationHub} />
        <Route path="/project/:id" component={ProjectDetail} />
        <Route path="/student/dashboard" component={StudentDashboard} />
        <Route path="/teacher/dashboard" component={TeacherDashboard} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/journey-cinema" component={JourneyCinema} />
        <Route path="/resources" component={Resources} />
        <Route path="/wall-mode" component={WallMode} />
        <Route path="/vote" component={Vote} />
        <Route path="/project-submission" component={ProjectSubmissionPage} />
        <Route
          path="/project-submission/:categoryId"
          component={ProjectSubmissionPage}
        />
        <Route path="/category/:categoryId" component={SubcategoriesPage} />
        <Route
          path="/category/:categoryId/subcategory/:subcategoryName"
          component={SubcategoryDetailPage}
        />
        <Route
          path="/category/:categoryId/subcategory/:subcategoryName/submit"
          component={ProjectSubmissionPage}
        />
        <Route path="/my-projects" component={StudentDashboard} />
        <Route path="/my-projects/:projectId" component={ProjectDetail} />
        {/* تمت إضافة مسار اللعبة هنا */}
        <Route path="/experiments/abu-dhabi-restoration" component={RestorationGame} />
        <Route path="/experiments/abu-dhabi-mangrove" component={MangroveLab} />
        <Route
          path="/eco-journey/abu-dhabi-world/mission"
          component={MangroveGuardiansMission}
        />
        <Route path="/eco-journey/abu-dhabi-world">
          {() => <AbuDhabiWorld />}
        </Route>
        <Route
          path="/eco-journey/dubai-world/mission"
          component={DubaiEnergyMission}
        />
        <Route path="/eco-journey" component={EcoJourneyPage} />
        {/* مسارات المهام والتلعيب (إضافية) */}
        <Route path="/missions" component={Missions} />
        <Route path="/missions/:id" component={MissionDetail} />
        <Route path="/impact" component={Impact} />
        {/* MyJourney يقبل خاصية embedded لذلك نمرّره كدالة عرض */}
        <Route path="/my-journey">{() => <TravelBook />}</Route>
        <Route path="/explore" component={Explore} />
        <Route path="/explore/:categorySlug" component={ZoneDetail} />
        <Route
          path="/teacher/mission-verification"
          component={MissionVerification}
        />
        <Route path="/dashboard" component={DashboardRedirect} />
        <Route path={"/404"} component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <UserWelcomeToast />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
