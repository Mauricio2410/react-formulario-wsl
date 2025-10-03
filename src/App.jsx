import { useState } from 'react';
import './App.css';

function App() {
  // --- STATE MANAGEMENT ---
  const [estudiantes, setEstudiantes] = useState([
    { id: 1, documento: '123456789', nombre: 'Luis', apellido: 'gutiérrez', correo: '1@gmail.com', telefono: '96111111' }
  ]);

  const [formState, setFormState] = useState({
    documento: '',
    nombre: '',
    apellido: '',
    telefono: '',
    correo: ''
  });

  const [isEditing, setIsEditing] = useState(null); // Will hold the ID of the student being edited

  // --- HANDLER FUNCTIONS ---
  const handleInputChange = (evento) => {
    const { name, value } = evento.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = (evento) => {
    evento.preventDefault();

    if (isEditing) {
      // Logic to update an existing student
      const listaActualizada = estudiantes.map(est =>
        est.id === isEditing ? { ...formState, id: isEditing } : est
      );
      setEstudiantes(listaActualizada);
      setIsEditing(null); // Exit editing mode
    } else {
      // Logic to add a new student
      const nuevoEstudiante = {
        id: Date.now(),
        ...formState
      };
      setEstudiantes([...estudiantes, nuevoEstudiante]);
    }

    // Reset the form
    setFormState({ documento: '', nombre: '', apellido: '', telefono: '', correo: '' });
  };

  const handleEliminar = (idAEliminar) => {
    const nuevaLista = estudiantes.filter(estudiante => estudiante.id !== idAEliminar);
    setEstudiantes(nuevaLista);
  };

  const handleEditar = (idAEditar) => {
    const estudianteAEditar = estudiantes.find(est => est.id === idAEditar);
    if (estudianteAEditar) {
      setFormState(estudianteAEditar); // Load student data into the form
      setIsEditing(idAEditar); // Enter editing mode
    }
  };

  const handleCancelar = () => {
    setFormState({ documento: '', nombre: '', apellido: '', telefono: '', correo: '' });
    setIsEditing(null); // Exit editing mode
  };

  // --- JSX RENDER ---
  return (
    <div className="app-container">
      <div className="form-column">
        <h2>{isEditing ? 'Editando Estudiante' : 'Formulario'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Documento:</label>
            <input type="text" name="documento" value={formState.documento} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Nombre:</label>
            <input type="text" name="nombre" value={formState.nombre} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Apellido:</label>
            <input type="text" name="apellido" value={formState.apellido} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Teléfono:</label>
            <input type="text" name="telefono" value={formState.telefono} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Correo:</label>
            <input type="email" name="correo" value={formState.correo} onChange={handleInputChange} />
          </div>
          <button type="submit" className="btn btn-register">{isEditing ? 'Actualizar' : 'Registrar'}</button>
          <button type="button" className="btn btn-cancel" onClick={handleCancelar}>Cancelar</button>
        </form>
      </div>

      <div className="list-column">
        <h2>Lista de estudiantes</h2>
        
        {estudiantes.length > 0 ? (
          <div className="student-list">
            <div className="list-header">
              <span>Documento</span>
              <span>Nombre</span>
              <span>Apellido</span>
              <span>Correo</span>
              <span>Teléfono</span>
              <span>Acciones</span>
            </div>
            {estudiantes.map(estudiante => (
              <div className="list-row" key={estudiante.id}>
                <span>{estudiante.documento}</span>
                <span>{estudiante.nombre}</span>
                <span>{estudiante.apellido}</span>
                <span>{estudiante.correo}</span>
                <span>{estudiante.telefono}</span>
                <div className="action-buttons">
                  <button className="btn-edit" onClick={() => handleEditar(estudiante.id)}>Editar</button>
                  <button className="btn-delete" onClick={() => handleEliminar(estudiante.id)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="lista-vacia">
            <p>No hay estudiantes registrados.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
