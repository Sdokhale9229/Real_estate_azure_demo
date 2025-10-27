const combinedData = {
  amenitiesOptions: [
    "Swimming Pool",
    "Gym",
    "Elevators",
    "Terrace",
    "Balcony",
    "Roof terrace",
    "Air conditioning",
    "Coffee pot",
    "Internet",
    "Grill",
    "Power Backup",
    "CCTV",
    "Oven",
    "Radio",
    "24/7 Security",
  ],
  propertyTypes: ["Apartment", "House", "Office", "Villa", "Bunglow", "Flat"],
  years: [
    "2012",
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
  ],
  aggregateAmountData: {
    title: "Total Aggregate Amount",
    amount: "inr 5.8M",
    details: [
      { label: "Total Collected Amount", value: "inr 1.3M" },
      { label: "Total Pending Amount", value: "inr 4.5M" },
    ],
  },
  flatsInfoData: {
    title: "Total Flats",
    count: 100,
    status: [
      { label: "Flats Sold", value: 70, color: "red" },
      { label: "Available Flats", value: 10, color: "green" },
      { label: "Blocked Flats", value: 20, color: "gray" },
    ],
    colorKey: ["red", "green", "gray"],
  },
  features: [
    { name: "Swimming pool", available: true },
    { name: "Grill", available: true },
    { name: "Balcony", available: true },
    { name: "Oven", available: true },
    { name: "Terrace", available: true },
    { name: "Air conditioning", available: true },
    { name: "Computer", available: true },
    { name: "Internet", available: true },
    { name: "Radio", available: true },
    { name: "Coffee pot", available: true },
    { name: "Roof terrace", available: true },
  ],
  partnerData: [
    {
      avatar:
        "https://cdn.icon-icons.com/icons2/2438/PNG/512/boy_avatar_icon_148455.png",
      name: "Shubham Yadav",
      date: "12 Oct, 2015 - 05 Mar, 2018",
      rating: 4,
    },
    {
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKrtjVCl1B3BiwOyAzs61SZhoToYOF1e-vPA&s",
      name: "Kartik Dogra",
      date: "10 Oct, 2018 - 05 Mar, 2022",
      rating: 5,
    },
    {
      avatar: "https://cdn-icons-png.flaticon.com/512/6858/6858504.png",
      name: "Shivam Yadav",
      date: "05 Mar, 2022 - 05 Mar, 2023",
      rating: 5,
    },
  ],
  images: [
    {
      id: 1,
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKWZXuSU9gqxl31gk-jbTGjzgb3E3BcQigYA&s",
      altText: "Living room with sofa and TV",
    },
    {
      id: 2,
      imageUrl:
        "https://media.designcafe.com/wp-content/uploads/2021/10/16123134/modern-galley-kitchen-with-island-marble-top.jpg",
      altText: "Modern kitchen with island",
    },
    {
      id: 3,
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnEwmSPPy8gd3-AOPTkiIVDgSnw_WkE9j2_A&s",
      altText: "Aerial view of a parking lot",
    },
  ],
  properties: [
    {
      id: 1,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSGH7kTr__2_gQEgOt6rxXEcDvg_ok19hCKw&s",
      title: "Arihant Anaika",
      location: "Mumbai",
      propertytype: "cottage",
      builder: "Arihant Anaika",
      accessibilityFeatures: ["Pool", "Spa", "Garden", "Gym"],
      bhk: "3",
      bath: "2",
      sqft: "1000",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 5000000,
      status: "Sale",
    },
    {
      id: 2,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
      title: "Bhomiraj",
      location: "Delhi",
      propertytype: "villa",
      builder: "Bhoomi Height",
      accessibilityFeatures: ["Pool", "Balcony", "Parking"],
      bhk: "3",
      bath: "2",
      sqft: "900",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Rent",
    },
    {
      id: 3,
      image:
        "https://img.freepik.com/free-photo/skyscraper-blue-sky-background_23-2148184256.jpg",
      title: "Lodha Tower B",
      location: "Pune",
      propertytype: "cottage",
      builder: "Godrej Properties",
      accessibilityFeatures: ["Pool", "Spa", "Gym"],
      bhk: "3",
      bath: "1",
      sqft: "800",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Sale",
    },
    {
      id: 4,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
      title: "Akshar Tower",
      location: "Mumbai",
      propertytype: "flat",
      builder: "Prestige Group",
      accessibilityFeatures: ["Pool", "Spa", "Garden", "Gym"],
      bhk: "1",
      bath: "1",
      sqft: "700",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Sold",
    },
    {
      id: 5,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2r0jfUMNdBVIca4E3NL33RkaiMxlCF5ZKavmpGSB7nweE1qpuhn0_s6qyrHD6u5jbKU4&usqp=CAU",
      title: "Arihant Anaika",
      location: "Bangalore",
      propertytype: "cottage",
      builder: "Gami Group",
      accessibilityFeatures: ["Pool", "Spa", "Gym"],
      bhk: "2",
      bath: "1",
      sqft: "1500",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Rent",
    },
    {
      id: 6,
      image:
        "https://img.freepik.com/free-photo/skyscraper-blue-sky-background_23-2148184256.jpg",
      title: "Bhomiraj Tower A",
      location: "Mumbai",
      propertytype: "villas",
      builder: "Arihant Anaika",
      accessibilityFeatures: ["Pool", "Spa", "Gym", "Garden"],
      bhk: "3",
      bath: "1",
      sqft: "1500",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Sold",
    },
    {
      id: 7,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
      title: "Beverly Hills",
      location: "Hyderabad",
      propertytype: "villa",
      builder: "Gami Group",
      accessibilityFeatures: ["Pool", "Garden", "Spa"],
      bhk: "4",
      bath: "2",
      sqft: "900",
      description:
        "There are many variations of passages of Lorem Ipsum available...",
      price: 2250000,
      status: "Available",
    },
  ],
};

// doughnutData: {
//   labels: ["Booked", "Available", "Blocked"],
//   datasets: [
//     {
//       data: [10, 30, 60],
//       backgroundColor: ["red", "green", "gray"],
//     },
//   ],
// },

export default combinedData;
