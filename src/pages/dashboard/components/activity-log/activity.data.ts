export type ActivityType = "Transaction" | "Listing" | "Support" | "User";

export type ActivityRow = {
  id: string;
  title: string;
  subtitle: string;
  type: ActivityType;
  dateLabel: string; 
  timeLabel: string; 
};

export const ACTIVITY_ROWS: ActivityRow[] = [
  {
    id: "1",
    title: "Subscription made",
    subtitle: "Simisola Jegede subscribed to plus plan",
    type: "Transaction",
    dateLabel: "24 Oct, 2025",
    timeLabel: "01:08 pm",
  },
  {
    id: "2",
    title: "Property submitted for approval",
    subtitle: "Yusuf Idris submitted property for approval",
    type: "Listing",
    dateLabel: "24 Oct, 2025",
    timeLabel: "07:38 am",
  },
  {
    id: "3",
    title: "Report made",
    subtitle: "Yusuf Idris: Property is being marketed without consent",
    type: "Support",
    dateLabel: "24 Oct, 2025",
    timeLabel: "03:48 am",
  },
  {
    id: "4",
    title: "Account added",
    subtitle: "Chijioke Nwanze registered an account",
    type: "User",
    dateLabel: "24 Oct, 2025",
    timeLabel: "06:41 pm",
  },
  {
    id: "5",
    title: "Subscription made",
    subtitle: "Kamson Bolu subscribed to pro plan",
    type: "Transaction",
    dateLabel: "24 Nov, 2025",
    timeLabel: "06:32 pm",
  },
  {
    id: "6",
    title: "Account added",
    subtitle: "Chijioke Nwanze registered an account",
    type: "User",
    dateLabel: "02 Oct, 2025",
    timeLabel: "07:13 pm",
  },
  {
    id: "7",
    title: "Property submitted for approval",
    subtitle: "Yusuf Idris submitted property for approval",
    type: "Listing",
    dateLabel: "24 June, 2023",
    timeLabel: "01:34 pm",
  },
  {
    id: "8",
    title: "Account added",
    subtitle: "Chijioke Nwanze registered an account",
    type: "User",
    dateLabel: "24 Aug, 2023",
    timeLabel: "10:32 pm",
  },
  {
    id: "9",
    title: "Account added",
    subtitle: "Chijioke Nwanze registered an account",
    type: "User",
    dateLabel: "24 Sep, 2024",
    timeLabel: "11:49 pm",
  },
  {
    id: "10",
    title: "Property submitted for approval",
    subtitle: "Yusuf Idris submitted property for approval",
    type: "Listing",
    dateLabel: "24 Aug, 2023",
    timeLabel: "04:15 am",
  },
];