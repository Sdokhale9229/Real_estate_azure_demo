export const amenitiesOptions = [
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
  ];
  
  export const propertyTypes = [
    "Apartment",
    "House",
    "Office",
    "Villa",
    "Bunglow",
    "Flat",
  ];
  
  export const years = [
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
  ];
  
  export const aggregateAmountData = {
    title: "Total Aggregate Amount",
    amount: "inr 5.8M",
    details: [
      { label: "Total Collected Amount", value: "inr 1.3M" },
      { label: "Total Pending Amount", value: "inr 4.5M" },
    ],
  };
  
  export const flatsInfoData = {
    title: "Total Flats",
    count: 100,
    status: [
      { label: "Flats Sold", value: 20, color: "red" },
      { label: "Available Flats", value: 30, color: "green" },
      { label: "Blocked Flats", value: 50, color: "gray" },
    ],
    colorKey: ["red", "green", "gray"],
  };
  
  export const doughnutData = {
    labels: ["Booked", "Available", "Blocked"],
    datasets: [
      {
        data: [
          flatsInfoData.status[0].value,
          flatsInfoData.status[1].value,
          flatsInfoData.status[2].value,
        ],
        backgroundColor: ["red", "green", "gray"],
      },
    ],
  };
  
  export const features = [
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
  ];
  
  export const partnerData = [
    {
      avatar: "https://cdn.icon-icons.com/icons2/2438/PNG/512/boy_avatar_icon_148455.png",
      name: "Shubham Yadav",
      date: "12 Oct, 2015 - 05 Mar, 2018",
      rating: 4,
    },
    {
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKrtjVCl1B3BiwOyAzs61SZhoToYOF1e-vPA&s",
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
  ];
  
  export const images = [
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
  ];