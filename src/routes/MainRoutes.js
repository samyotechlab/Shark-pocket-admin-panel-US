import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
import BankVerificationRequest from 'views/BankVerificationRequest/BankVerificationRequest';
import BankVerificationDetails from 'views/BankVerificationRequest/BankVerificationDetail';
import MasterReasons from 'views/VerificationFailReasons/MasterReasons';

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));
const UserManagement = Loadable(lazy(() => import('views/User')));
const Games = Loadable(lazy(() => import('views/Games')));
const Reports = Loadable(lazy(() => import('views/Reports')));
const LeaderBoard = Loadable(lazy(() => import('views/LeaderBoard')));
const Policy = Loadable(lazy(() => import('views/LeaderBoard')));
const WithDrawRequest = Loadable(lazy(() => import('views/WithDrawRequest')));
const States = Loadable(lazy(() => import('views/States')));
const Banners = Loadable(lazy(() => import('views/Banners')));
const EmailTemplates = Loadable(lazy(() => import('views/EmailTemplates')));
const HelpSupport = Loadable(lazy(() => import('views/Help&Support')));
const Notification = Loadable(lazy(() => import('views/Notification')));
const AddTemplates = Loadable(lazy(() => import('views/EmailTemplates/AddTemplates')));
const ViewUser = Loadable(lazy(() => import('views/User/ViewUser')));
const Invoice = Loadable(lazy(() => import('views/TaxInvoice/Invoice/Invoice')));
const ViewGame = Loadable(lazy(() => import('views/Games/ViewGames')));
const GameRule = Loadable(lazy(() => import('views/GamesRule')));
const TaxInvoice = Loadable(lazy(() => import('views/TaxInvoice')));
const Logout = Loadable(lazy(() => import('layout/MainLayout/Logout/Logout')));
const AadharVerificationRequest = Loadable(lazy(() => import('views/AadharRequest/AadharVerificationRequest')));
const PanVerificationRequest = Loadable(lazy(() => import('views/PanRequest/PanRequest')));
const BankDetailsVerificationFail = Loadable(lazy(() => import('views/VerificationFailReasons/BankDetailsVerificationFail')));


// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'user',
          element: <UserManagement />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'user/viewuser/:_id',
          element: <ViewUser />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'games',
          element: <Games />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'user/viewgame/:_id',
          element: <ViewGame />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'reports',
          element: <Reports />
        }
      ]
    },
    // {
    //   path: 'dashboard',
    //   children: [
    //     {
    //       path: 'leaderboard',
    //       element: <LeaderBoard />
    //     }
    //   ]
    // },
    {
      path: 'dashboard',
      children: [
        {
          path: 'policy',
          element: <Policy />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'banner',
          element: <Banners />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'states',
          element: <States />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'withdrawrequest',
          element: <WithDrawRequest />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'aadharRequest',
          element: <AadharVerificationRequest />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'panRequest',
          element: <PanVerificationRequest />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'bankeVerificationRequest',
          element: <BankVerificationRequest />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'bankeVerificationRequest/viewRequest/',
          element: <BankVerificationDetails />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'broadcast',
          element: <Notification />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'helpsupport',
          element: <HelpSupport />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'logout',
          element: <Logout />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'emailtemplate/addTemplates',
          element: <AddTemplates />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'gamerules',
          element: <GameRule />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'masterReasons',
          element: <MasterReasons />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'taxinvoice',
          element: <TaxInvoice />
        }
      ]
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'taxinvoice/invoice/app/:id',
          element: <Invoice />
        }
      ]
    }
  ]
};

export default MainRoutes;
