import React, { Suspense, lazy } from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { NON_DEFAULT_LOCALES } from './i18n/locales';

const Landing = lazy(() => import('./pages/landing'));
const Home = lazy(() => import('./pages/home'));
const AboutUs = lazy(() => import('./pages/about'));
const ContactUs = lazy(() => import('./pages/contact'));
const Mission = lazy(() => import('./pages/mission'));
const Vision = lazy(() => import('./pages/vision'));
const Story = lazy(() => import('./pages/story'));
const Packages = lazy(() => import('./pages/packages'));
const PackageInfo = lazy(() => import('./pages/package-info'));
const Destinations = lazy(() => import('./pages/destinations'));
const DestinationInfo = lazy(() => import('./pages/destination-info'));
const Blog = lazy(() => import('./pages/blog'));
const BlogInfo = lazy(() => import('./pages/blog-info'));
const BackWaters = lazy(() => import('./places/backwaters'));
const Arts = lazy(() => import('./places/arts'));
const Theyyam = lazy(() => import('./places/theyyam'));
const Ayurveda = lazy(() => import('./places/ayurveda'));
const MarketPage = lazy(() => import('./pages/markets'));

const withPrefix = (prefix, path) => {
  if (!prefix) return path;
  if (path === '/') return prefix;
  return `${prefix}${path}`;
};

const createAppRoutes = (prefix = '') => [
  <Route
    exact
    path={withPrefix(prefix, '/')}
    component={Landing}
    key={`${prefix}-home`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/home')}
    component={Landing}
    key={`${prefix}-home-alias`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala')}
    render={(props) => <Home {...props} region="Kerala" />}
    key={`${prefix}-kerala`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/india')}
    render={(props) => <Home {...props} region="India" />}
    key={`${prefix}-india`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/world')}
    render={(props) => <Home {...props} region="World" />}
    key={`${prefix}-world`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-holidays-from-uk')}
    render={() => <MarketPage marketKey="uk" />}
    key={`${prefix}-market-uk`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-tours-from-europe')}
    render={() => <MarketPage marketKey="europe" />}
    key={`${prefix}-market-europe`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-vacation-packages-usa')}
    render={() => <MarketPage marketKey="usa" />}
    key={`${prefix}-market-usa`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-holidays-from-australia')}
    render={() => <MarketPage marketKey="australia" />}
    key={`${prefix}-market-australia`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-packages-from-uae')}
    render={() => <MarketPage marketKey="uae" />}
    key={`${prefix}-market-uae`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/kerala-packages-for-nri')}
    render={() => <MarketPage marketKey="nri" />}
    key={`${prefix}-market-nri`}
  />,
  <Route path={withPrefix(prefix, '/about')} component={AboutUs} key={`${prefix}-about`} />,
  <Route
    exact
    path={withPrefix(prefix, '/destinations')}
    component={Destinations}
    key={`${prefix}-destinations`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/destination/:slug')}
    component={DestinationInfo}
    key={`${prefix}-destination`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/packages')}
    component={Packages}
    key={`${prefix}-packages`}
  />,
  <Route
    exact
    path={withPrefix(prefix, '/package/:slug')}
    component={PackageInfo}
    key={`${prefix}-package`}
  />,
  <Route exact path={withPrefix(prefix, '/blog')} component={Blog} key={`${prefix}-blog`} />,
  <Route
    exact
    path={withPrefix(prefix, '/blog/:slug')}
    component={BlogInfo}
    key={`${prefix}-blog-info`}
  />,
  <Route path={withPrefix(prefix, '/contact')} component={ContactUs} key={`${prefix}-contact`} />,
  <Route
    exact
    path={withPrefix(prefix, '/mission')}
    component={Mission}
    key={`${prefix}-mission`}
  />,
  <Route path={withPrefix(prefix, '/vision')} component={Vision} key={`${prefix}-vision`} />,
  <Route path={withPrefix(prefix, '/our-story')} component={Story} key={`${prefix}-story`} />,
  <Route
    path={withPrefix(prefix, '/backwaters')}
    component={BackWaters}
    key={`${prefix}-backwaters`}
  />,
  <Route path={withPrefix(prefix, '/theyyam')} component={Theyyam} key={`${prefix}-theyyam`} />,
  <Route path={withPrefix(prefix, '/ayurveda')} component={Ayurveda} key={`${prefix}-ayurveda`} />,
  <Route path={withPrefix(prefix, '/arts')} component={Arts} key={`${prefix}-arts`} />,
];

function AppRoutes() {
  return (
    <Router>
      <I18nProvider>
        <Suspense
          fallback={
            <div className="preloader">
              <div className="cssload-speeding-wheel" />
            </div>
          }
        >
          <Switch>
            <Route
              path="/en"
              render={({ location }) => {
                const nextPath = location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
                return <Redirect to={`${nextPath}${location.search}${location.hash}`} />;
              }}
            />
            {NON_DEFAULT_LOCALES.flatMap((code) => createAppRoutes(`/${code}`))}
            {createAppRoutes('')}
          </Switch>
        </Suspense>
      </I18nProvider>
    </Router>
  );
}

export default AppRoutes;
