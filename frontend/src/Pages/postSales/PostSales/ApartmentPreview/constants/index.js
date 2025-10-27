export const Apartments = [
  {
    id: 1,
    wing: "A",
    totalFlatNumber: [
      { type: "total", number: 50 },
      { type: "booked", number: 22 },
      { type: "available", number: 15 },
      { type: "blocked", number: 13 },
    ],
    floors: [
      {
        floorNumber: 1,
        flats: [
          { flatNumber: 101, status: "Booked" },
          { flatNumber: 102, status: "Booked" },
          { flatNumber: 103, status: "Available" },
          { flatNumber: 104, status: "Booked" },
          { flatNumber: 105, status: "Available" },
          { flatNumber: 106, status: "Booked" },
          { flatNumber: 107, status: "Blocked" },
          { flatNumber: 108, status: "Available" },
          { flatNumber: 109, status: "Available" },
          { flatNumber: 110, status: "Blocked" },
        ],
      },
      {
        floorNumber: 2,
        flats: [
          { flatNumber: 201, status: "Blocked" },
          { flatNumber: 202, status: "Available" },
          { flatNumber: 203, status: "Available" },
          { flatNumber: 204, status: "Booked" },
          { flatNumber: 205, status: "Blocked" },
          { flatNumber: 206, status: "Booked" },
          { flatNumber: 207, status: "Booked" },
          { flatNumber: 208, status: "Blocked" },
          { flatNumber: 209, status: "Available" },
          { flatNumber: 210, status: "Available" },
          { flatNumber: 211, status: "Booked" },
          { flatNumber: 212, status: "Blocked" },
          { flatNumber: 213, status: "Booked" },
          { flatNumber: 214, status: "Booked" },
          { flatNumber: 215, status: "Booked" },
          { flatNumber: 216, status: "Blocked" },
          { flatNumber: 217, status: "Booked" },
          { flatNumber: 218, status: "Booked" },
        ],
      },
      {
        floorNumber: 3,
        flats: [
          { flatNumber: 301, status: "Available" },
          { flatNumber: 302, status: "Booked" },
          { flatNumber: 303, status: "Blocked" },
          { flatNumber: 304, status: "Booked" },
          { flatNumber: 305, status: "Booked" },
        ],
      },
      {
        floorNumber: 4,
        flats: [
          { flatNumber: 401, status: "Booked" },
          { flatNumber: 402, status: "Blocked" },
          { flatNumber: 403, status: "Available" },
          { flatNumber: 404, status: "Blocked" },
          { flatNumber: 405, status: "Available" },
          { flatNumber: 406, status: "Available" },
          { flatNumber: 407, status: "Booked" },
        ],
      },
      {
        floorNumber: 5,
        flats: [
          { flatNumber: 501, status: "Available" },
          { flatNumber: 502, status: "Available" },
          { flatNumber: 503, status: "Booked" },
          { flatNumber: 504, status: "Blocked" },
        ],
      },
      {
        floorNumber: 6,
        flats: [
          { flatNumber: 601, status: "Blocked" },
          { flatNumber: 602, status: "Booked" },
          { flatNumber: 603, status: "Booked" },
        ],
      },
      {
        floorNumber: 7,
        flats: [
          { flatNumber: 701, status: "Blocked" },
          { flatNumber: 702, status: "Available" },
        ],
      },
      {
        floorNumber: 8,
        flats: [{ flatNumber: 801, status: "Booked" }],
      },
    ],
  },
];

export const totalFlatsNumbers = [
  { type: "total", number: 195 },
  { type: "available", number: 79 },
  { type: "booked", number: 72 },
  { type: "blocked", number: 44 },
];

export const functionalMenuList = [
  {
    function: "Cancel Booking",
    href: "#",
    icon: "<CloseRoundedIcon/>",
    color: "#FF0000",
  },
  {
    function: "Demand Letter",
    href: "#",
    icon: "<NoteAltRoundedIcon/>",
    color: "#6E76E5",
  },
  {
    function: "Lead Dashboard",
    href: "#",
    icon: "<DashboardCustomizeRoundedIcon/>",
    color: "#37CD2A",
  },
  {
    function: "Reminder Letter",
    href: "#",
    icon: "<FilePresentRoundedIcon/>",
    color: "#6E76E5",
  },
  {
    function: "Payment Bulk Update",
    href: "#",
    icon: "<PaymentsRoundedIcon/>",
    color: "#37CD2A",
  },
];

export const headerButtonMenuList = [
  {
    buttonContent: "Payment Plan",
    variant: "outlined",
    startIcon: "PaymentsRounded",
    bgColor: "#F3F4FF",
  },
  {
    buttonContent: "Manage Parking",
    variant: "outlined",
    startIcon: "LocalParkingRounded",
    bgColor: "#F3F4FF",
  },
  {
    buttonContent: "Manage Flat",
    variant: "contained",
    startIcon: "DomainAddRounded",
    bgColor: "#6E76E5",
  },
];

export const wingsButtonMenuList = [
  {
    buttonContent: "Export Details",
    variant: "contained",
    startIcon: "ExitToAppRounded",
    bgColor: "#6E76E5",
  },
  {
    buttonContent: "Add Flat",
    variant: "contained",
    startIcon: "AddRounded",
    bgColor: "#6E76E5",
  },
];

export const bookingSchemaList = {
  booked: [
    { type: "Edit Flat", iconName: "BorderColorRounded", href: "#" },
    {
      type: "Record Transaction",
      iconName: "RemoveRedEyeRounded",
      href: "#",
    },
    {
      type: "Cancel Booking",
      iconName: "CloseRounded",
      href: "#",
    },
    {
      type: "Booking Details",
      iconName: "DvrRounded",
      href: "#",
    },
  ],
  available: [
    {
      type: "Book Flat",
      iconName: "DoneRounded",
      href: "#",
    },
    {
      type: "Block Flat",
      iconName: "RemoveRedEyeRounded",
      href: "#",
    },
    {
      type: "Edit Flat",
      iconName: "BorderColorRounded",
      href: "#",
    },
  ],
  blocked: [
    {
      type: "Un-Block Flat",
      iconName: "UndoRounded",
      href: "#",
    },
    {
      type: "Edit Flat",
      iconName: "BorderColorRounded",
      href: "#",
    },
  ],
};
