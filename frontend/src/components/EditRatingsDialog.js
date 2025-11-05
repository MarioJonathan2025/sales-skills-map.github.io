import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Edit } from 'lucide-react';

const EditRatingsDialog = ({ open, onOpenChange, person, skills, onUpdate }) => {
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    if (person) {
      setRatings(person.ratings);
    }
  }, [person]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (person) {
      onUpdate(person.id, ratings);
      onOpenChange(false);
    }
  };

  const handleRatingChange = (skillId, value) => {
    setRatings({ ...ratings, [skillId]: value[0] });
  };

  if (!person) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px] bg-white max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Edit className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold">Editar Calificaciones</DialogTitle>
              <DialogDescription className="text-base mt-1">
                {person.name} - {person.position}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            {skills.map(skill => (
              <div key={skill.id} className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="text-sm font-medium text-gray-800">
                    {skill.name}
                  </Label>
                  <span className="text-2xl font-bold text-emerald-600 min-w-[3rem] text-right">
                    {ratings[skill.id] || 0}
                  </span>
                </div>
                <Slider
                  value={[ratings[skill.id] || 0]}
                  onValueChange={(value) => handleRatingChange(skill.id, value)}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            ))}
          </div>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="transition-all"
            >
              Cancelar
            </Button>
            <Button 
              type="submit"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white transition-all"
            >
              <Edit className="w-4 h-4 mr-2" />
              Guardar Cambios
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditRatingsDialog;
