export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  style: string;
  material?: string;
}
export const materials = ["Все", "Сталь", "Дерево", "МДФ"];

const filledProducts: Product[] = [
  {
    id: 1,
    name: "Elegant Oak Entry Door",
    price: "25 000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZqJTFscxoolNHo4lnVSvzHJTGfCysCTkMpsmXhdbIDXfuYy5YwQUf1wRs7UN1Bcm0eqvOSjn1oO1Ipbes0ynwO9utkk3rsmjoDl2pNIeYaDIYTy2SsGmdVZ6Lwm8DvNR4n2AJOH5ZNVhLtyyksnHpSAdchroeJdfgjkCjqDOEilorEhsOoue9sNipmTD30DcTw633LCGvQ97XjlA0IHp9TuioPyiWwA2g6arTaxZYIJJ3WmuszwBhBwRdVH960IA2YRP6-At6SGP6",
    style: "Классический",
  },
  {
    id: 2,
    name: "Modern Steel Security Door",
    price: "32 000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBye7PoEs0fh7WDWXYiq8KQFc9CQW4bH5sfg6vc9wOCe6TSjTIC00H2dIDKGbocFnUbqzsB27x6GS074AoFJSSz_xTG6rZ0QJVjWQK7rMpCPBFJGIoHUQWAjyo40VgA9tZ_su9_49j-tXiDDl59SRYO4HrdBhZW0G3NqcUcujmsC0CazcDVo_7xFvJgw3FHlPfU3p8VdcY1Y89RsGToqyThBMAe8ZsRSufUWC8_ItDp7yZUjbcpWtoc_JfI_oWtpSXKI95dYRLzY4Yy",
    style: "Современный",
  },
  {
    id: 3,
    name: "Classic Mahogany Interior",
    price: "28 500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKkhIH5fVl2-fW0BvVUQi8L0of5FvTRbSiNzZ_rbt0GR4r0xny1BQkQqlkpzyAGxUpJ8qEYwB3BDUugnLi8AvGyUM053cbkd543a1SxrG57MVcUjdP6OA9tc-97apfv_TrECLGlThrN16E0H1hNGiDtKaHcq1MFC1cEhY3QtVPQDw1jSfnW732TCdqI6qmam6sKjoKvTgAtsZ_2iAI2PLtros1yDK_dNOUvNeX7i2-xaJQODXSj7HeeNQ2Pfb4cn4X-LigUEbiWGb3",
    style: "Классический",
  },
  {
    id: 4,
    name: "Contemporary Glass Panel",
    price: "41 000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEJZOdyJAFdvcnKvL2TLmMvboc08HQTyAdFq7fM_MVbOdDyppghWu-PTnT408cUlrVVgX3cLm3kekOXE20HR8pt6xQ4c9Kc_BR2XpEaaioVTF3nPaU5GxwsiLHINBDIbDhynNHATe4OaDQI-ox9T-FA-FWH688usGhc8Jtx3HszuOkC_kOZZFok87zGDm6vEcAlFmgm0qYiSIytZBg1-t58N_zO8ihTPWoAvu_HHX2RGAdPHj3smrOxoJFJP7iGuBGI76TL6G7g2RW",
    style: "Современный",
  },
  {
    id: 5,
    name: "Rustic Pine Barn Door",
    price: "19 800",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD1lbZJmlHu-gBSiTyoBXEoxjQnKAaMC0es3mwUEpzk5D3Zm6gBe-cxk4x2ldw5D4CLy-NsAJP64d60laQtTaBXX8yBHYKyMj6mog1GAF2TJL_VsH7QNNI0gb48L4vtZaIt_YYMxB6dj2-lvb1AouhugSBFxsMbPuQZrcAZ2aEzuKGlxaUzFEWeJL5qAwJUeYaV11Mrr-1oHmHtUEckQttAfhR6SwYJtsmRa4h-Tr98D75ZLVn6fs1vw5iiYmmka2So58CPgXNn15Tm",
    style: "Лофт",
  },
  {
    id: 6,
    name: "Minimalist White Panel Door",
    price: "15 500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzkiwzE__3nsDkl72kjya9HaMvbsjwmT8pzjgBEh-7k9XFKtT16Y1-sIAqAjcRZYOcXPZwE9PIkxpvV1qiG0z0q_TCpY7k9hQQo8WOYjnErC_dCCVXRixAQorxClkrQqiseycbPEY9cE-xlKQLl0eRJ_rCWT9jNbXHxOm1pIGfNFEkCjavLDeHwtA0kUVFFNnWf0wSEzCH0YKRjMYmE6k_EubwLSUZpW4YYMskbrf8oaTSVvnFhkuQSsGeHCeLUs_IWpr4HhQ-1ihF",
    style: "Минимализм",
  },
  {
    id: 7,
    name: "Luxury Walnut Double Door",
    price: "75 000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Классический",
  },
  {
    id: 8,
    name: "Industrial Metal Frame Door",
    price: "38 900",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ6WDBzsDfn9zxR7VhNeu4UcvT6jKLMLgQH61uxacVygiOC0e3Hnj_ke_gCN7D00n8hD00ZvhTvTF_ZSyZYCmt9-anSCQ-xiSOLHCyUX2a9Uiyt-Pyn3RGLqRMbGKg9np1Sc61-lbRythDPnAmwsubpSlgYf8Np3Vjb2eqmmhRDADSJP_rDdqcN3x6AiN5IaJ9cCqFAjSxGfUvI2oVXn-td92qOvAOOmfAVZHpZ4gj5RRJpA9oadT-Vq8h3w_DtI54J8gRYYIbsDO7",
    style: "Лофт",
  },
  {
    id: 9,
    name: "Frosted Glass Wooden Door",
    price: "29 500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Скандинавский",
  },
  {
    id: 10,
    name: "Dark Oak Sliding Door",
    price: "33 200",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Классический",
  },
  {
    id: 11,
    name: "Steel Office Partition Door",
    price: "24 400",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Современный",
  },
  {
    id: 12,
    name: "Vintage Arch Top Door",
    price: "48 700",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Классический",
  },
  {
    id: 13,
    name: "Modern Minimal Black Door",
    price: "37 000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Минимализм",
  },
  {
    id: 14,
    name: "French Double Glass Door",
    price: "54 900",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Классический",
  },
  {
    id: 15,
    name: "Carved Teak Designer Door",
    price: "62 300",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Классический",
  },
  {
    id: 16,
    name: "Heavy Duty Fire Exit Door",
    price: "22 800",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqA033CeCYipVErnS97wmV59-gkTAHO9lyysK8-1eXH-EvCmZmzSbhPNxNgb5L0LCAmLdsuA7oU6kigJVdN8Qz3faM3RErpcc-DNgnT800mbZF6dPAlDKpQgOWlnwdODTHfISPHCW9RmFI3qvQlGPCzu_2oPKnursXnIeVHuTu15xM4drDxf9q5D92EAR2fUIJo0ciEpto2YK_v2HbkugDxUDgXZhcPE6M-6yrnh-S6TlAwgOcOU_6I3mtSmV0R7u2KwZeYhexICQE",
    style: "Лофт",
  },
  {
    id: 17,
    name: "Heritage Mahogany Panel Door",
    price: "17 500",
    image:
      "https://www.riversidemillwork.ca/wp-content/uploads/2022/09/French_Doors.jpg",
    style: "Классический",
  },
  {
    id: 18,
    name: "Industrial Steel Loft Door",
    price: "24 300",
    image: "/images/1.jpg",
    style: "Лофт",
  },
  {
    id: 19,
    name: "Scandinavian White Panel Door",
    price: "18 900",
    image: "/images/2.jpg",
    style: "Скандинавский",
  },
  {
    id: 20,
    name: "Sleek Glass Pivot Door",
    price: "52 000",
    image: "/images/3.jpg",
    style: "Современный",
  },
  {
    id: 21,
    name: "Minimalist Black Metal Door",
    price: "29 700",
    image: "/images/4.jpg",
    style: "Минимализм",
  },
  {
    id: 22,
    name: "Oak Carved Entry Door",
    price: "32 100",
    image: "/images/5.jpg",
    style: "Классический",
  },
  {
    id: 23,
    name: "Raw Concrete Interior Door",
    price: "22 400",
    image: "/images/6.jpg",
    style: "Лофт",
  },
  {
    id: 24,
    name: "Light Birch Scandinavian Door",
    price: "26 800",
    image: "/images/7.jpg",
    style: "Скандинавский",
  },
  {
    id: 25,
    name: "Contemporary Aluminum Door",
    price: "38 500",
    image: "/images/8.jpg",
    style: "Современный",
  },
  {
    id: 26,
    name: "Pure White Flush Door",
    price: "19 300",
    image: "/images/9.jpg",
    style: "Минимализм",
  },
  {
    id: 27,
    name: "Premium Cherry Wood Door",
    price: "41 900",
    image: "/images/10.jpg",
    style: "Классический",
  },
  {
    id: 28,
    name: "Reclaimed Wood Loft Door",
    price: "35 600",
    image: "/images/11.jpg",
    style: "Лофт",
  },
  {
    id: 29,
    name: "Nordic Pine Entrance Door",
    price: "23 200",
    image: "/images/12.jpg",
    style: "Скандинавский",
  },
  {
    id: 30,
    name: "High-Tech Smart Door",
    price: "75 800",
    image: "/images/13.jpg",
    style: "Современный",
  },
  {
    id: 31,
    name: "Seamless Steel Panel Door",
    price: "33 300",
    image: "/images/14.jpg",
    style: "Минимализм",
  },
  {
    id: 32,
    name: "Victorian Paneled Door",
    price: "28 450",
    image: "/images/15.jpg",
    style: "Классический",
  },
  {
    id: 33,
    name: "Black Iron Sliding Door",
    price: "30 900",
    image: "/images/16.jpg",
    style: "Лофт",
  },
  {
    id: 34,
    name: "Soft Grey Sanded Door",
    price: "21 600",
    image: "/images/17.jpg",
    style: "Скандинавский",
  },
  {
    id: 35,
    name: "Frosted Glass Modern Door",
    price: "46 200",
    image: "/images/18.jpg",
    style: "Современный",
  },
  {
    id: 36,
    name: "Smooth Walnut Flush Door",
    price: "36 150",
    image: "/images/19.jpg",
    style: "Минимализм",
  },
  {
    id: 37,
    name: "Majestic Rosewood Door",
    price: "55 000",
    image: "/images/20.jpg",
    style: "Классический",
  },
  {
    id: 38,
    name: "Distressed Metal Warehouse Door",
    price: "48 750",
    image: "/images/21.jpg",
    style: "Лофт",
  },
  {
    id: 39,
    name: "White Oak Nordic Door",
    price: "24 950",
    image: "/images/22.jpg",
    style: "Скандинавский",
  },
  {
    id: 40,
    name: "Bold Black Pivot Door",
    price: "65 300",
    image: "/images/23.jpg",
    style: "Современный",
  },
  {
    id: 41,
    name: "Subtle Silver Panel Door",
    price: "27 800",
    image: "/images/24.jpg",
    style: "Минимализм",
  },
  {
    id: 42,
    name: "Grand Maple Front Door",
    price: "58 900",
    image: "/images/25.jpg",
    style: "Классический",
  },
  {
    id: 43,
    name: "Urban Loft Sliding Door",
    price: "31 400",
    image: "/images/26.jpg",
    style: "Лофт",
  },
  {
    id: 44,
    name: "Natural Beech Door",
    price: "20 500",
    image: "/images/27.jpg",
    style: "Скандинавский",
  },
  {
    id: 45,
    name: "Monochrome Steel Door",
    price: "53 200",
    image: "/images/28.jpg",
    style: "Современный",
  },
  {
    id: 46,
    name: "Invisible Tilt-out Door",
    price: "34 600",
    image: "https://picsum.photos/seed/46/320/512",
    style: "Минимализм",
  },
  {
    id: 47,
    name: "Antique Oak Frame Door",
    price: "49 100",
    image: "https://picsum.photos/seed/47/320/512",
    style: "Классический",
  },
  {
    id: 48,
    name: "Concrete Panel Loft Door",
    price: "37 900",
    image: "https://picsum.photos/seed/48/320/512",
    style: "Лофт",
  },
  {
    id: 49,
    name: "Nordic Mist Grey Door",
    price: "22 300",
    image: "https://picsum.photos/seed/49/320/512",
    style: "Скандинавский",
  },
  {
    id: 50,
    name: "Ultra Slim Glass Door",
    price: "79 000",
    image: "https://picsum.photos/seed/50/320/512",
    style: "Современный",
  },
];
export const products = filledProducts.map((product, index) => ({
  ...product,
  material: materials[index % materials.length],
}));
console.log(filledProducts);
