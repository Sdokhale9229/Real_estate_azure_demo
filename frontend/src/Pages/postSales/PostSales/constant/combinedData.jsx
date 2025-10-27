const combinedData = [
  {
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
    ]
  },{
    propertyTypes: [
      "Apartment",
      "House",
      "Office",
      "Villa",
      "Bunglow",
      "Flat",
    ]
  },
  {

    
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
    ]},
    {
    aggregateAmountData: {
      title: "Total Aggregate Amount",
      amount: "inr 5.8M",
      details: [
        { label: "Total Collected Amount", value: "inr 1.3M" },
        { label: "Total Pending Amount", value: "inr 4.5M" },
      ],
    }},
    {
    flatsInfoData: {
      title: "Total Flats",
      count: 100,
      status: [
        { label: "Flats Sold", value: 20, color: "red" },
        { label: "Available Flats", value: 30, color: "green" },
        { label: "Blocked Flats", value: 50, color: "gray" },
      ],
      colorKey: ["red", "green", "gray"],
    }},
    {
    doughnutData: {
      labels: ["Booked", "Available", "Blocked"],
      datasets: [
        {
          data: [
            20,
            30,
            50,
          ],
          backgroundColor: ["red", "green", "gray"],
        },
      ],
    }},
    {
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
    ]},{
    partnerData: [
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
    ]},{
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
    ]},{
    properties: [
      {
        id: 1,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSGH7kTr__2_gQEgOt6rxXEcDvg_ok19hCKw&s",
        title: 'Arihant Anaika',
        location: 'Mumbai',
        propertytype: 'Apartment',
        builder: 'Arihant Anaika',
        accessibilityFeatures: [ 'Spa', 'Garden', 'Gym'],
        bhk: [1,2,3],
        bath: '2',
        sqft: [500, 1200],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price: [6000000,15000000],
        status: 'Available (50)',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 2,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
        title: 'Bhomiraj',
        location: 'Delhi',
        propertytype: 'Flat',
        builder: 'Bhoomi Height',
        accessibilityFeatures: ['Pool', 'Balcony', 'Parking'],
        bhk: [1,2],
        bath: '2',
        sqft: [500, 1000],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price:[4000000,10000000],
        status: 'Sold',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 3,
        image: "https://img.freepik.com/free-photo/skyscraper-blue-sky-background_23-2148184256.jpg",
        title: 'Lodha Tower B',
        location: 'Pune',
        propertytype: 'Flat',
        builder: 'Godrej Properties',
        accessibilityFeatures: ['Pool', 'Spa', 'Gym'],
        bhk: [2,3,4],
        bath: '1',
        sqft: [600, 1500],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price: [7000000,20000000],
        status: 'Unavailable',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
        title: 'Akshar Tower',
        location: 'Mumbai',
        propertytype: 'Flat',
        builder: 'Prestige Group',
        accessibilityFeatures: ['Pool', 'Spa', 'Garden', 'Gym'],
        bhk: [1,2,3],
        bath: '1',
        sqft: [1000, 2000],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price: [5000000,25000000],
        status: 'Available (76)',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2r0jfUMNdBVIca4E3NL33RkaiMxlCF5ZKavmpGSB7nweE1qpuhn0_s6qyrHD6u5jbKU4&usqp=CAU",
        title: 'Arihant Anaika',
        location: 'Bangalore',
        propertytype: 'Apartment',
        builder: 'Gami Group',
        accessibilityFeatures: ['Pool'],
        bhk: [1,2,3,4],
        bath: '1',
        sqft: [700, 1800],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price: [5000000,30000000],
        status: 'Available (100)',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 6,
        image: "https://img.freepik.com/free-photo/skyscraper-blue-sky-background_23-2148184256.jpg",
        title: 'Bhomiraj Tower A',
        location: 'Mumbai',
        propertytype: 'Flat',
        builder: 'Arihant Anaika',
        accessibilityFeatures: ['Pool', 'Spa', 'Gym', 'Garden'],
        bhk: [1,2,3,4,5],
        bath: '1',
        sqft: [500, 2000],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price:[5000000,50000000],
        status: 'Sold',
        coordinates: [19.076, 72.8777]
      },
      {
        id: 7,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KFpqDIqD3podtHMRf4XmNHGeafpH6W0BKjQa1Feykz1yDmhA3gvxErQR4q-lPFFBIXU&usqp=CAU",
        title: 'Beverly Hills',
        location: 'Hyderabad',
        propertytype: 'Apartment',
        builder: 'Gami Group',
        accessibilityFeatures: ['Pool', 'Garden', 'Spa'],
        bhk: [2,3],
        bath: '2',
        sqft: [500, 1000],
        description: 'There are many variations of passages of Lorem Ipsum available...',
        price: [5000000,15000000],
        status: 'Available (132)',
        coordinates: [19.076, 72.8777]
      },
    ],
  },
];

export default combinedData;