import { ENV } from './env';

// const URLS = {
//   dev: {
//     login: 'https://dev-engagement.rynotrax.com/auth/login?redirect=/app/engagement-list',
//     engagementList: 'https://dev-engagement.rynotrax.com/app/engagement-list'
//   },
//   stage: {
//     login: 'https://staging-engagement.rynotrax.com/auth/login?redirect=/',
//     engagementList: 'https://staging-engagement.rynotrax.com/app/engagement-list'
//   }
// };

const URLs = {
  prod: {
    login: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    dashboard: "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    myprofile_personal_details: "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/7",
    myprofile_contact_details: "https://opensource-demo.orangehrmlive.com/web/index.php/pim/contactDetails/empNumber/7",
    myprofile_report_to: "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewReportToDetails/empNumber/7",
  }
}

export const AppUrls = URLs[ENV];
