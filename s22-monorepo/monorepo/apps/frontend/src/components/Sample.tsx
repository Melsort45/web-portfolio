import { useState, useEffect } from 'react';

const HelloComponent = ({ message, alertStyle = 'bg-transparent' }: { message: string, alertStyle?: string }) => {
  return (<div className={alertStyle}> <p>{message}</p> </div>);
}

const Sample = () => {
  const [index, setIndex] = useState<number>(0);
  const [guardian, setGuardian] = useState<number>(0);

  const [initiative, setInitiative] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if(initiative === null) {
      // TODO: Call backend
      const fetchInitiatives = async () => {
        try {
          setIsLoading(true);
          setError(null);
          const response = await fetch('/api/initiatives');
          if(!response.ok) {
            throw new Error(`Failed to retrieve initiatives.`);
          }
          const result = await response.json();
          setInitiative(result);
        } catch(err) {
          setError(err.message);
        }
      }
      fetchInitiatives();
    }
  }, [initiative]);

  useEffect(() => {
    if (index > 5)
      console.log(`New index: ${index}`);
  }, [index]);

  useEffect(() => {
    console.log(`New guardian: ${guardian}`);
  }, [guardian]);

  useEffect(() => {
    if (index === guardian)
      console.log(`Me too`);
  }, [index, guardian]);

  const onClickButton = () => {
    setIndex(index + 1);
    console.log(index);
  }

  const onClickButton2 = () => {
    setGuardian(guardian + 1);
    // console.log(index);
  }

  if (isLoading)
    return (
      <div className="container py-5 text-center">
        <h1>Loading data...</h1>
      </div>
    );
  if (error) {
    <div className="alert alert-danger">
      <h4 className="alert-heading fw-bold mb-1">{error}</h4>
    </div>
  }
  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans">
        {initiative && (
          <div>
            {initiative?.map((initv) => (
              <div>
                <p>{initv.id}</p>
                <p>{initv.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <HelloComponent message={`Hello world ${index}`} />
        <button className="btn btn-sm" onClick={onClickButton}> Click me {index % 2 === 0 ? 'Even' : 'Odd'} </button>

        <button className="btn btn-sm" onClick={onClickButton2}> Click Guardian</button>
        {index % 10 === 0 && <HelloComponent message={`Gotcha`} />}
        {index % 10 === 0 ? <HelloComponent message={`Gotcha`} /> : <HelloComponent message={`Not Gotcha`} />}
      </div>
    </>
  );
}

export default Sample;