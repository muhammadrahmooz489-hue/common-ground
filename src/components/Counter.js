import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../redux/actions';
import Button from './Button';

const Counter = () => {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <section>
      <h2>Counter: {count}</h2>
      <Button label="+" onClick={() => dispatch(increment())} />
      <Button label="-" onClick={() => dispatch(decrement())} />
    </section>
  );
};

export default Counter;
