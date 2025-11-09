import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { TaskForm } from './components/TaskForm';

function App() {
  return (
    <>
      <TaskForm />
    </>
  );
}

export default App;
