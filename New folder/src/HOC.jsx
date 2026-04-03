const withName = (WrappedComponent) => {
  const NewComponent = (props) => {
    return <WrappedComponent {...props} name="Component rendered" />;
  };
  
  NewComponent.displayName = `withName(${WrappedComponent.displayName || WrappedComponent.name})`;
  return NewComponent;
};
const Greeting = (props) => {
  return( 
  
  <h1>Hello, {props.name}!</h1>)
};
const EnhancedGreeting = withName(Greeting);


export default EnhancedGreeting;
