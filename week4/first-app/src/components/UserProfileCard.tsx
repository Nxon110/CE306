import React from 'react';
import SkillTag from './SkillTag';
import type { Skill } from './SkillTag';

export type UserData = {
  id: string;
  name: string;
  email: string;
  online: boolean;
  avatarUrl: string;
  skills: Skill[];
};

interface UserProfileCardProps {
  user: UserData;
  onViewDetails: (id: string) => void;
}

const UserProfileCard: React.FC<UserProfileCardProps> = ({ user, onViewDetails }) => {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 16,
        width: 320,
        margin: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        backgroundColor: 'white',
        fontFamily: 'Arial, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* ส่วนหัว user */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        <img
          src={user.avatarUrl}
          alt={user.name}
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            objectFit: 'cover',
            marginRight: 16,
          }}
        />
        <div style={{ textAlign: 'left' }}>
          <h3 style={{ margin: '0 0 6px 0', color: '#000' }}>{user.name}</h3>
          <p style={{ margin: '0 0 4px 0', fontSize: 14, color: '#262424ff' }}>{user.email}</p>
          <p style={{ fontSize: 14, color: user.online ? 'green' : 'gray', margin: 0 }}>
            {user.online ? '● Online' : '● Offline'}
          </p>
        </div>
      </div>

      {/* Skills */}
      <div style={{ marginBottom: 16, textAlign: 'left' }}>
        <p style={{ fontWeight: 'bold', marginBottom: '6px', color: '#262424ff' }}>Skills:</p>
        <div style={{ marginTop: 6 }}>
          {user.skills.map((skill, idx) => (
            <SkillTag key={idx} skillName={skill.skillName} level={skill.level} />
          ))}
        </div>
      </div>

      {/* ปุ่ม */}
      <button
        onClick={() => onViewDetails(user.id)}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          padding: '12px 0',
          cursor: 'pointer',
          fontWeight: 'bold',
          fontSize: 16,
          width: '100%',
        }}
      >
        View Details
      </button>
    </div>
  );
};

export default UserProfileCard;