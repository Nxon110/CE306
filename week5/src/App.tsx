import './App.css'
import Counter from './useState';
import NoDependency from './NoDependency';
import EmptyDependency from './EmptyDependencyArray';
import Counters from './Counter';
import UserForm from './UserForm';


function App() {

  return (
    <>
      {/* <Counter initialCount={5} /> */}
      {/* <NoDependency /> */}
      {/* <EmptyDependency /> */}
      {/* <Counters /> */}
      <UserForm /> 
    </>
  )
}

export default App