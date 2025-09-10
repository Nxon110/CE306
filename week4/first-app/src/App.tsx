// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import React from "react";
// import Greeting from "./components/Greeting";
// import WelcomeBanner from "./components/WelcomeBanner";

// function App() {
//     return (
//         <div>
//             <Greeting name="ผู้ใช้งาน TypeScript" messageCount={5}/>
//             <Greeting name="นักพัฒนา Vite"/>

//             <WelcomeBanner title="ยินดีต้อนรับสู่โลกของ TypeScript!">
//                 <p>เนื้อหานี้ส่งผ่าน children prop</p>
//             </WelcomeBanner>
//         </div>
//     );
// }

// export default App;






import React from 'react';
import UserProfileCard from './components/UserProfileCard';
import type { UserData } from './components/UserProfileCard';

const App: React.FC = () => {
    const users: UserData[] = [
        {
            id: 'user1',
            name: 'Karen Kaliona',
            email: 'karen.k@example.com',
            online: true,
            avatarUrl: 'https://preview.redd.it/33tf0ef5ycc91.jpg?auto=webp&s=1b170e2bf2dd637866edacbac686b97dd9b221b5',
            skills: [
                { skillName: 'React', level: 'Advanced' },
                { skillName: 'TypeScript', level: 'Intermediate' },
                { skillName: 'CSS', level: 'Advanced' },
            ],
        },
        {
            id: 'user2',
            name: 'Bamii Astor',
            email: 'bamii.a@example.com',
            online: true,
            avatarUrl: 'https://scontent.fbkk12-4.fna.fbcdn.net/v/t39.30808-6/517994875_122161539854386767_2602302755108606576_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeFMBhMJv--kQimH-1a351QwAaU-MYoZ820BpT4xihnzbQqY_pt3RbofjSH5WI8yVyVhD5nTL7V9m45cbFUMMznQ&_nc_ohc=GprqM5d38ccQ7kNvwH47AsR&_nc_oc=AdnYOyhoDBs0lisPChbX6jV-F0UJ2BOD4XT372OBe4U0y3WuZrMFmY3Sawz5f8xYQUosfgSh9MPp8gE1LRipMJF7&_nc_zt=23&_nc_ht=scontent.fbkk12-4.fna&_nc_gid=bIvtMxzXsf9pgElc_8PTDQ&oh=00_AfaSWfGpiVzILy9nLE1BQulz9K5hFZxZhuE_wgzrR1HFfQ&oe=68C75981',
            skills: [
                { skillName: 'Project Management', level: 'Advanced' },
                { skillName: 'Construction', level: 'Beginner' },
            ],
        },
        {
            id: 'user3',
            name: 'Neon Alpha',
            email: 'neon.a@example.com',
            online: false,
            avatarUrl: 'https://scontent.fbkk12-1.fna.fbcdn.net/v/t39.30808-6/475307762_992995839345331_8774480659850459286_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHtA7Vk6cB0tJzxttdaH7oiKsJhhOR35LAqwmGE5HfksJWo_mKEgrLPK37ay_ceQnQHvAqcPwhK0K5jBe6EN3Uf&_nc_ohc=A5ft64Eb5JIQ7kNvwHvTcTn&_nc_oc=Adm8CDKR3C_Gd8KgjiNp8jR3_eRzBjMq4zeXjcLB6Ea4BtGIvWJT7dEnMfoVvk18ftJf63dp2xCL4jNhgwSXCeVT&_nc_zt=23&_nc_ht=scontent.fbkk12-1.fna&_nc_gid=IrDYOQXG-1Xwk0wG61cV7Q&oh=00_AfbvWV5fWyiBW2ycAlsL6Jxt8TYn-UudT8TyR-vIHU0KDw&oe=68C759D8',
            skills: [
                { skillName: 'Vue.js' },
                { skillName: 'Node.js', level: 'Intermediate' },
            ],
        },
    ];

    const handleViewDetails = (userId: string) => {
        alert(`Viewing details for user ID: ${userId}`);
    };

    return (
        <div
            style={{
                backgroundColor: '#d4dde6ff',
                height: '100vh',
                width: '100vw',
                padding: 40,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxSizing: 'border-box',
            }}
        >
            <h1 style={{ margin: '0 0 32px', color: '#333' }}>User Profile Cards</h1>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 24,
                    flexWrap: 'nowrap',
                    maxWidth: 1100,
                    width: '100%',
                }}
            >
                {users.map((user) => (
                    <UserProfileCard key={user.id} user={user} onViewDetails={handleViewDetails} />
                ))}
            </div>
        </div>
    );
};

export default App;