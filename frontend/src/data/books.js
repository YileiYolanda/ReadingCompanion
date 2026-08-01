const books = [
  {
    id: 1,

    title: "Atomic Habits",

    author: "James Clear",

    cover: "/covers/atomic-habits.jpg",

    status: "reading",

    currentPage: 168,

    totalPages: 248,

    lastReadAt: "Today",

    reflection:
      "Identity is more important than goals."
  },

  {
    id: 2,

    title: "Deep Work",

    author: "Cal Newport",

    cover: "/covers/deep-work.jpg",

    status: "finished",

    currentPage: 304,

    totalPages: 304,

    lastReadAt: "Last week",

    reflection:
      "Deep work is becoming increasingly valuable."
  },

  {
    id: 3,

    title: "The Psychology of Money",

    author: "Morgan Housel",

    cover: "/covers/psychology-of-money.jpg",

    status: "wishlist",

    currentPage: 0,

    totalPages: 256,

    lastReadAt: null,

    reflection: ""
  },

  {                                                                               
    id: 4,

    title: "Educated",

    author: "Tara Westover",

    cover: "/covers/educated.jpg",

    status: "finished",

    currentPage: 352,

    totalPages: 352,

    lastReadAt: "Two months ago",

    reflection:
      "Education is not just learning facts; it changes how we see the world."
  }
];

export default books;