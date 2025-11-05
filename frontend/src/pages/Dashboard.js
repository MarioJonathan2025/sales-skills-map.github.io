import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockSkills, mockSalespersons } from '../mock';
import RadarChart from '../components/RadarChart';
import SalespersonCard from '../components/SalespersonCard';
import AddSalespersonDialog from '../components/AddSalespersonDialog';
import AddSkillDialog from '../components/AddSkillDialog';
import EditRatingsDialog from '../components/EditRatingsDialog';
import CompareDialog from '../components/CompareDialog';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import { LogOut, UserPlus, Plus, Users, GitCompare, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [skills, setSkills] = useState([]);
  const [salespersons, setSalespersons] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [addPersonOpen, setAddPersonOpen] = useState(false);
  const [addSkillOpen, setAddSkillOpen] = useState(false);
  const [editRatingsOpen, setEditRatingsOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [personToEdit, setPersonToEdit] = useState(null);

  useEffect(() => {
    setSkills(mockSkills);
    setSalespersons(mockSalespersons);
    if (mockSalespersons.length > 0) {
      setSelectedPerson(mockSalespersons[0]);
    }
  }, []);

  const handleLogout = () => {
    logout();
    toast({
      title: 'Sesión cerrada',
      description: 'Has cerrado sesión correctamente',
    });
    navigate('/login');
  };

  const handleAddPerson = (newPerson) => {
    const personWithId = {
      ...newPerson,
      id: Date.now().toString(),
      ratings: skills.reduce((acc, skill) => ({ ...acc, [skill.id]: 5 }), {})
    };
    setSalespersons([...salespersons, personWithId]);
    toast({
      title: 'Vendedor agregado',
      description: `${newPerson.name} ha sido agregado exitosamente`,
    });
  };

  const handleAddSkill = (newSkill) => {
    const skillWithId = { ...newSkill, id: Date.now().toString() };
    setSkills([...skills, skillWithId]);
    
    // Agregar calificación por defecto para la nueva habilidad en todos los vendedores
    const updatedSalespersons = salespersons.map(person => ({
      ...person,
      ratings: { ...person.ratings, [skillWithId.id]: 5 }
    }));
    setSalespersons(updatedSalespersons);
    
    toast({
      title: 'Habilidad agregada',
      description: `${newSkill.name} ha sido agregada exitosamente`,
    });
  };

  const handleDeletePerson = (personId) => {
    setSalespersons(salespersons.filter(p => p.id !== personId));
    if (selectedPerson?.id === personId) {
      setSelectedPerson(salespersons.find(p => p.id !== personId) || null);
    }
    toast({
      title: 'Vendedor eliminado',
      description: 'El vendedor ha sido eliminado exitosamente',
    });
  };

  const handleDeleteSkill = (skillId) => {
    setSkills(skills.filter(s => s.id !== skillId));
    
    // Eliminar calificaciones de esa habilidad de todos los vendedores
    const updatedSalespersons = salespersons.map(person => {
      const { [skillId]: _, ...remainingRatings } = person.ratings;
      return { ...person, ratings: remainingRatings };
    });
    setSalespersons(updatedSalespersons);
    
    toast({
      title: 'Habilidad eliminada',
      description: 'La habilidad ha sido eliminada exitosamente',
    });
  };

  const handleEditRatings = (personId) => {
    const person = salespersons.find(p => p.id === personId);
    setPersonToEdit(person);
    setEditRatingsOpen(true);
  };

  const handleUpdateRatings = (personId, newRatings) => {
    const updatedSalespersons = salespersons.map(person =>
      person.id === personId ? { ...person, ratings: newRatings } : person
    );
    setSalespersons(updatedSalespersons);
    
    if (selectedPerson?.id === personId) {
      setSelectedPerson({ ...selectedPerson, ratings: newRatings });
    }
    
    toast({
      title: 'Calificaciones actualizadas',
      description: 'Las calificaciones han sido actualizadas exitosamente',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Habilidades de Ventas
                </h1>
                <p className="text-sm text-gray-600">Panel de Control</p>
              </div>
            </div>
            <Button 
              onClick={handleLogout}
              variant="outline"
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-400 transition-all"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button 
            onClick={() => setAddPersonOpen(true)}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Agregar Vendedor
          </Button>
          <Button 
            onClick={() => setAddSkillOpen(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <Plus className="w-4 h-4 mr-2" />
            Agregar Habilidad
          </Button>
          <Button 
            onClick={() => setCompareOpen(true)}
            variant="outline"
            className="border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-400 transition-all transform hover:scale-105"
          >
            <GitCompare className="w-4 h-4 mr-2" />
            Comparar Vendedores
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Total Vendedores</p>
                <p className="text-4xl font-bold text-emerald-600 mt-2">{salespersons.length}</p>
              </div>
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Users className="w-7 h-7 text-emerald-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Habilidades</p>
                <p className="text-4xl font-bold text-teal-600 mt-2">{skills.length}</p>
              </div>
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-teal-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">Promedio General</p>
                <p className="text-4xl font-bold text-cyan-600 mt-2">
                  {salespersons.length > 0 
                    ? (salespersons.reduce((acc, p) => 
                        acc + Object.values(p.ratings).reduce((sum, r) => sum + r, 0) / Object.values(p.ratings).length, 0
                      ) / salespersons.length).toFixed(1)
                    : '0'}
                </p>
              </div>
              <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center">
                <GitCompare className="w-7 h-7 text-cyan-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Radar Chart */}
        {selectedPerson && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Evaluación de <span className="text-emerald-600">{selectedPerson.name}</span>
            </h2>
            <RadarChart 
              person={selectedPerson} 
              skills={skills}
            />
          </div>
        )}

        {/* Salespersons Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Users className="w-6 h-6 mr-2 text-emerald-600" />
            Equipo de Ventas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {salespersons.map(person => (
              <SalespersonCard
                key={person.id}
                person={person}
                skills={skills}
                onSelect={setSelectedPerson}
                onDelete={handleDeletePerson}
                onEdit={handleEditRatings}
                isSelected={selectedPerson?.id === person.id}
              />
            ))}
          </div>
        </div>

        {/* Skills List */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Habilidades Evaluadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map(skill => (
              <div 
                key={skill.id} 
                className="flex items-center justify-between p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-md transition-all group"
              >
                <span className="font-medium text-gray-800">{skill.name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteSkill(skill.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Eliminar
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Dialogs */}
      <AddSalespersonDialog 
        open={addPersonOpen} 
        onOpenChange={setAddPersonOpen}
        onAdd={handleAddPerson}
      />
      <AddSkillDialog 
        open={addSkillOpen} 
        onOpenChange={setAddSkillOpen}
        onAdd={handleAddSkill}
      />
      <EditRatingsDialog
        open={editRatingsOpen}
        onOpenChange={setEditRatingsOpen}
        person={personToEdit}
        skills={skills}
        onUpdate={handleUpdateRatings}
      />
      <CompareDialog
        open={compareOpen}
        onOpenChange={setCompareOpen}
        salespersons={salespersons}
        skills={skills}
      />
    </div>
  );
};

export default Dashboard;
