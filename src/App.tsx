import { Check, Leaf } from "lucide-react";
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import PublicLayout from "./components/Site";
import { Empty, Loading } from "./components/UI";
import { dayKey } from "./lib/model";
import { StoreProvider, useApp } from "./lib/store";
import { Auth, SettingsPage } from "./pages/Account";
import Landing from "./pages/Landing";
import { Academy, ArticlePage, AskRitu } from "./pages/Learn";
import {
  About,
  Contact,
  FeaturesPage,
  HowItWorks,
  Privacy,
} from "./pages/Public";
import { Calendar, Diary, Ovulation } from "./pages/Tracking";
import Workspace, { Overview } from "./pages/Workspace";
const Insights = lazy(() =>
  import("./pages/Analytics").then((m) => ({ default: m.Insights })),
);
const Reports = lazy(() =>
  import("./pages/Analytics").then((m) => ({ default: m.Reports })),
);
const Admin = lazy(() => import("./pages/Admin"));
function Shell() {
  const loc = useLocation();
  const { message, t, toast, data, ready, email } = useApp();
  useEffect(() => {
    if (!loc.hash) window.scrollTo(0, 0);
    else document.getElementById(loc.hash.slice(1))?.scrollIntoView();
  }, [loc.pathname, loc.hash]);
  useEffect(() => {
    if (
      ready &&
      loc.pathname.startsWith("/app") &&
      data.profile.reminders &&
      !data.diary.some((e) => e.date === dayKey())
    ) {
      const key = `ritu:reminder:${email || "guest"}:${dayKey()}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        toast(
          t(
            "A gentle reminder: your daily check-in is ready when you are.",
            "ದಿನದ ದಾಖಲೆಗಾಗಿ ಒಂದು ಮೃದುವಾದ ಜ್ಞಾಪನೆ.",
          ),
        );
      }
    }
  }, [
    ready,
    loc.pathname,
    data.profile.reminders,
    data.diary,
    email,
    t,
    toast,
  ]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("Skip to content", "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ")}
      </a>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Landing />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="how-it-works" element={<HowItWorks />} />
            <Route path="about" element={<About />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="contact" element={<Contact />} />
            <Route path="academy" element={<Academy />} />
            <Route path="academy/:id" element={<ArticlePage />} />
            <Route path="login" element={<Auth key="login" loginMode />} />
            <Route path="register" element={<Auth key="register" />} />
            <Route path="admin" element={<Admin />} />
            <Route
              path="*"
              element={
                <div className="container public-page">
                  <Empty
                    icon={Leaf}
                    title={t("A little off the path.", "ಪುಟ ಸಿಗಲಿಲ್ಲ.")}
                    action={
                      <Link to="/" className="btn btn-primary">
                        {t("Return home", "ಮುಖಪುಟಕ್ಕೆ ಮರಳಿ")}
                      </Link>
                    }
                  >
                    {t(
                      "This page does not exist. Your wellness space is just a click away.",
                      "ಈ ಪುಟ ಲಭ್ಯವಿಲ್ಲ. ಮುಖಪುಟಕ್ಕೆ ಮರಳಿ.",
                    )}
                  </Empty>
                </div>
              }
            />
          </Route>
          <Route path="app" element={<Workspace />}>
            <Route index element={<Overview />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="ovulation" element={<Ovulation />} />
            <Route path="diary" element={<Diary />} />
            <Route path="insights" element={<Insights />} />
            <Route path="ask" element={<AskRitu />} />
            <Route path="academy" element={<Academy inside />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Suspense>
      {message && (
        <div className="toast" role="status">
          <Check size={16} />
          {message}
        </div>
      )}
    </>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <StoreProvider>
          <Shell />
        </StoreProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
