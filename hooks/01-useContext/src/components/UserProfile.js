import React, { useState } from 'react';
import { useAuth, useTheme } from '../contexts';

function UserProfile() {
  const { user, updateUser, isAuthenticated } = useAuth();
  const { colors } = useTheme();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(user || {});
  
  if (!isAuthenticated) {
    return (
      <div style={{ 
        padding: '2rem', 
        textAlign: 'center',
        color: colors.text 
      }}>
        <h2>请先登录查看个人资料</h2>
      </div>
    );
  }
  
  const handleSave = () => {
    updateUser(formData);
    setEditMode(false);
    alert('资料更新成功！');
  };
  
  const handleCancel = () => {
    setFormData(user);
    setEditMode(false);
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <div style={{ padding: '2rem' }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: colors.cardBg,
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h2 style={{ color: colors.text, margin: 0 }}>个人资料</h2>
          
          <button
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            style={{
              background: colors.primary,
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {editMode ? '保存资料' : '编辑资料'}
          </button>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <img 
              src={user.avatar} 
              alt={user.name}
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: `4px solid ${colors.primary}`
              }}
            />
          </div>
          
          <div style={{ flex: 1 }}>
            {editMode ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: colors.text, marginBottom: '0.5rem' }}>姓名：</span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '4px',
                      border: `1px solid ${colors.text}33`,
                      backgroundColor: colors.background,
                      color: colors.text
                    }}
                  />
                </label>
                
                <label style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ color: colors.text, marginBottom: '0.5rem' }}>邮箱：</span>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '4px',
                      border: `1px solid ${colors.text}33`,
                      backgroundColor: colors.background,
                      color: colors.text
                    }}
                  />
                </label>
                
                {editMode && (
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button
                      onClick={handleSave}
                      style={{
                        background: colors.primary,
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      保存
                    </button>
                    
                    <button
                      onClick={handleCancel}
                      style={{
                        background: 'transparent',
                        border: `1px solid ${colors.text}`,
                        color: colors.text,
                        padding: '0.5rem 1.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      取消
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span style={{ color: colors.text, opacity: 0.7 }}>姓名：</span>
                  <span style={{ color: colors.text, marginLeft: '1rem' }}>{user.name}</span>
                </div>
                
                <div>
                  <span style={{ color: colors.text, opacity: 0.7 }}>邮箱：</span>
                  <span style={{ color: colors.text, marginLeft: '1rem' }}>{user.email}</span>
                </div>
                
                <div>
                  <span style={{ color: colors.text, opacity: 0.7 }}>角色：</span>
                  <span style={{ color: colors.text, marginLeft: '1rem' }}>{user.role}</span>
                </div>
                
                <div>
                  <span style={{ color: colors.text, opacity: 0.7 }}>会员ID：</span>
                  <span style={{ color: colors.text, marginLeft: '1rem' }}>{user.id}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;