import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User, Mail, Briefcase, Trash2, Edit, Star } from 'lucide-react';

const SalespersonCard = ({ person, skills, onSelect, onDelete, onEdit, isSelected }) => {
  const averageRating = Object.values(person.ratings).length > 0
    ? (Object.values(person.ratings).reduce((sum, r) => sum + r, 0) / Object.values(person.ratings).length).toFixed(1)
    : 0;

  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 hover:shadow-2xl transform hover:scale-105 ${
        isSelected 
          ? 'ring-2 ring-emerald-500 shadow-xl bg-gradient-to-br from-emerald-50 to-teal-50' 
          : 'bg-white/90 backdrop-blur-sm hover:bg-white'
      }`}
      onClick={() => onSelect(person)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg font-bold text-gray-800">{person.name}</CardTitle>
              <Badge className="mt-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                {person.position}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-gray-600">
            <Mail className="w-4 h-4 mr-2 text-emerald-600" />
            <span className="truncate">{person.email}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <div>
              <p className="text-xs text-gray-600">Promedio</p>
              <p className="text-xl font-bold text-emerald-600">{averageRating}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(person.id);
              }}
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:border-emerald-400 transition-all"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(person.id);
              }}
              className="border-red-300 text-red-700 hover:bg-red-50 hover:border-red-400 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SalespersonCard;
