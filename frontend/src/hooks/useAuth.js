import { useContext } from 'react';
// Ici, on suppose que tu as un AuthContext quelque part dans ton app
// Si ce n'est pas le cas, il faudra l'ajouter, mais ce hook va déjà éviter l'erreur

const fakeUser = { username: 'demo', email: 'demo@email.com' };

export default function useAuth() {
  // Remplace ça par un vrai contexte si tu en as un
  // const { user, logout } = useContext(AuthContext);
  // return { user, logout };

  // Version bidon pour que ça marche tout de suite :
  const user = fakeUser;
  const logout = () => {
    // Ici tu mets la logique de déconnexion réelle
    window.localStorage.removeItem('token');
    window.location.reload();
  };
  return { user, logout };
} 