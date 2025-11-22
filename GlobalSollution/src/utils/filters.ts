import { Career, CareerStatus } from '../types/career';

export const filterCareers = (
  careers: Career[],
  searchTerm: string,
  status: CareerStatus,
  category: string
): Career[] => {
  return careers.filter(career => {
    const matchesSearch = 
      career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = status === 'Todas' || career.status === status;
    
    const matchesCategory = category === 'Todas' || career.category === category;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });
};

