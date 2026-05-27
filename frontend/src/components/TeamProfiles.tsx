import React, { useState, useEffect } from 'react';

interface Developer {
  id: number;
  nombre: string;
  rol: string;
  celular: string;
  email: string;
  foto: string;
}

const TeamProfiles: React.FC = () => {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Developer>>({});

  useEffect(() => {
    fetchDevelopers();
  }, []);

  const fetchDevelopers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/desarrolladores');
      const data = await response.json();
      setDevelopers(data);
    } catch (error) {
      console.error('Error al cargar desarrolladores:', error);
    }
  };

  const handleEdit = (developer: Developer) => {
    setEditingId(developer.id);
    setEditForm({ ...developer });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    
    try {
      await fetch(`http://localhost:5000/api/desarrolladores/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      setEditingId(null);
      setEditForm({});
      fetchDevelopers();
    } catch (error) {
      console.error('Error al actualizar:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar este desarrollador?')) {
      try {
        await fetch(`http://localhost:5000/api/desarrolladores/${id}`, {
          method: 'DELETE',
        });
        fetchDevelopers();
      } catch (error) {
        console.error('Error al eliminar:', error);
      }
    }
  };

  const getInitials = (nombre: string) => {
    return nombre.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <section id="perfiles" className="team-profile-section">
      <div className="container">
        <h2 className="section-title">Perfiles de Desarrolladores</h2>
        <div className="profile-grid">
          {developers.map((dev) => (
            <div key={dev.id} className="profile-card">
              {editingId === dev.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editForm.nombre || ''}
                    onChange={(e) => setEditForm({ ...editForm, nombre: e.target.value })}
                    placeholder="Nombre"
                  />
                  <input
                    type="text"
                    value={editForm.rol || ''}
                    onChange={(e) => setEditForm({ ...editForm, rol: e.target.value })}
                    placeholder="Rol"
                  />
                  <input
                    type="text"
                    value={editForm.celular || ''}
                    onChange={(e) => setEditForm({ ...editForm, celular: e.target.value })}
                    placeholder="Celular"
                  />
                  <input
                    type="email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    placeholder="Email"
                  />
                  <div className="profile-actions">
                    <button className="btn-edit" onClick={handleSaveEdit}>Guardar</button>
                    <button className="btn-delete" onClick={handleCancelEdit}>Cancelar</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="profile-avatar">
                    {getInitials(dev.nombre)}
                  </div>
                  <h3>{dev.nombre}</h3>
                  <span className="member-role">{dev.rol}</span>
                  <p><i className="fas fa-phone"></i> {dev.celular}</p>
                  <p><i className="fas fa-envelope"></i> {dev.email}</p>
                  <div className="profile-actions">
                    <button className="btn-edit" onClick={() => handleEdit(dev)}>
                      <i className="fas fa-edit"></i> Editar
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(dev.id)}>
                      <i className="fas fa-trash"></i> Eliminar
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamProfiles;
