// assets
import {
  IconHome,
  IconCalendarEvent,
  IconMail,
  IconFileUpload,
  IconFileInvoice,
  IconPhoneCall,
  IconAntennaBars5,
  IconChecklist,
  IconNotebook,
  IconPhoneCheck,
  IconUsers,
  IconTrophy,
  IconMenu2,
  IconSend,
  IconReportSearch,
  IconNotification,
  IconHelp,
  IconLogout,
  IconBell,
  IconMountain
} from '@tabler/icons';

// constant
const icons = {
  IconHome,
  IconCalendarEvent,
  IconMail,
  IconFileUpload,
  IconFileInvoice,
  IconPhoneCall,
  IconAntennaBars5,
  IconChecklist,
  IconNotebook,
  IconPhoneCheck,
  IconUsers,
  IconTrophy,
  IconMenu2,
  IconSend,
  IconReportSearch,
  IconNotification,
  IconHelp,
  IconLogout,
  IconBell,
  IconMountain
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const dashboard = {
  title: 'Dashboard-Menu',
  type: 'group',
  children: [
    {
      id: 'default',
      title: 'Dashboard',
      type: 'item',
      url: '/dashboard/default',
      icon: icons.IconHome,
      breadcrumbs: false
    },
    {
      id: '01',
      title: 'Users',
      type: 'item',
      url: '/dashboard/user',
      icon: icons.IconUsers,
      breadcrumbs: false
    },
    {
      id: '02',
      title: 'Games',
      type: 'item',
      url: '/dashboard/games',
      icon: icons.IconTrophy,
      breadcrumbs: false
    },
    // {
    //   id: '03',
    //   title: 'Leader Board',
    //   type: 'item',
    //   url: '/dashboard/leaderBoard',
    //   icon: icons.IconMenu2,
    //   breadcrumbs: false
    // },
    {
      id: '03',
      title: 'Banners',
      type: 'item',
      url: '/dashboard/banner',
      icon: icons.IconMountain,
      breadcrumbs: false
    },
    {
      id: '04',
      title: 'Withdraw Request',
      type: 'item',
      url: '/dashboard/withdrawrequest',
      icon: icons.IconSend,
      breadcrumbs: false
    },
    // {
    //   id: '06',
    //   title: 'Reports',
    //   type: 'item',
    //   url: '/dashboard/reports',
    //   icon: icons.IconReportSearch,
    //   breadcrumbs: false
    // },
    {
      id: '05',
      title: 'Aadhar  Request',
      type: 'item',
      url: '/dashboard/aadharRequest',
      icon: icons.IconSend,
      breadcrumbs: false
    },
  
    {
      id: '06',
      title: 'Pan  Request',
      type: 'item',
      url: '/dashboard/panRequest',
      icon: icons.IconSend,
      breadcrumbs: false
    },
    
    {
      id: '07',
      title: 'Bank Verifcation Request',
      type: 'item',
      url: '/dashboard/bankeVerificationRequest',
      icon: icons.IconSend,
      breadcrumbs: false
    },
    {
      id: '08',
      title: 'States',
      type: 'item',
      url: '/dashboard/states',
      icon: icons.IconNotebook,
      breadcrumbs: false
    },
    {
      id: '9',
      title: 'Notification',
      type: 'item',
      url: '/dashboard/broadcast',
      icon: icons.IconBell,
      breadcrumbs: false
    },
    {
      id: '10',
      title: 'Help & Support',
      type: 'item',
      url: '/dashboard/helpsupport',
      icon: icons.IconHelp,
      breadcrumbs: false
    },
    {
      id: '11',
      title: 'Game Rules',
      type: 'item',
      url: '/dashboard/gamerules',
      icon: icons.IconHelp,
      breadcrumbs: false
    },
    {
      id: '12',
      title: 'Tax Invoice',
      type: 'item',
      url: '/dashboard/taxinvoice',
      icon: icons.IconHelp,
      breadcrumbs: false
    },
    {
      id: '13',
      title: 'Master Fail Reasons',
      type: 'item',
      url: '/dashboard/masterReasons',
      icon: icons.IconHelp,
      breadcrumbs: false
    },
    {
      id: '14',
      title: 'Log out',
      type: 'item',
      url: '/dashboard/logout',
      icon: icons.IconLogout,
      breadcrumbs: false
    }
  ]
};

export default dashboard;
