import { EventEmitter, StockMarket, StockLogger, Observer } from './observer';

describe('EventEmitter', () => {
  test('notifies a subscribed observer', () => {
    const emitter = new EventEmitter<number>();
    const received: number[] = [];

    emitter.subscribe({ update: d => received.push(d) });
    emitter.notify(42);

    expect(received).toEqual([42]);
  });

  test('notifies multiple observers', () => {
    const emitter = new EventEmitter<string>();
    const log1: string[] = [];
    const log2: string[] = [];

    emitter.subscribe({ update: d => log1.push(d) });
    emitter.subscribe({ update: d => log2.push(d) });
    emitter.notify('hello');

    expect(log1).toEqual(['hello']);
    expect(log2).toEqual(['hello']);
  });

  test('does not notify an unsubscribed observer', () => {
    const emitter = new EventEmitter<number>();
    const received: number[] = [];
    const observer: Observer<number> = { update: d => received.push(d) };

    emitter.subscribe(observer);
    emitter.notify(1);
    emitter.unsubscribe(observer);
    emitter.notify(2);

    expect(received).toEqual([1]);
  });

  test('tracks subscriber count correctly', () => {
    const emitter = new EventEmitter<void>();
    const obs1: Observer<void> = { update: () => {} };
    const obs2: Observer<void> = { update: () => {} };

    expect(emitter.subscriberCount).toBe(0);
    emitter.subscribe(obs1);
    emitter.subscribe(obs2);
    expect(emitter.subscriberCount).toBe(2);
    emitter.unsubscribe(obs1);
    expect(emitter.subscriberCount).toBe(1);
  });

  test('does not throw when notifying with no subscribers', () => {
    const emitter = new EventEmitter<number>();
    expect(() => emitter.notify(99)).not.toThrow();
  });

  test('subscribing the same observer twice registers it only once', () => {
    const emitter = new EventEmitter<number>();
    const received: number[] = [];
    const observer: Observer<number> = { update: d => received.push(d) };

    emitter.subscribe(observer);
    emitter.subscribe(observer);
    emitter.notify(5);

    expect(received).toEqual([5]);
  });
});

describe('StockMarket', () => {
  test('notifies logger when a stock price is set', () => {
    const market = new StockMarket();
    const logger = new StockLogger();

    market.subscribe(logger);
    market.setPrice('AAPL', 175.5);

    expect(logger.log).toHaveLength(1);
    expect(logger.log[0]).toEqual({ symbol: 'AAPL', price: 175.5 });
  });

  test('notifies on every price update', () => {
    const market = new StockMarket();
    const logger = new StockLogger();

    market.subscribe(logger);
    market.setPrice('AAPL', 175);
    market.setPrice('AAPL', 180);
    market.setPrice('GOOG', 140);

    expect(logger.log).toHaveLength(3);
    expect(logger.log[2].symbol).toBe('GOOG');
  });

  test('stores the latest price internally', () => {
    const market = new StockMarket();
    market.setPrice('TSLA', 250);
    expect(market.getPrice('TSLA')).toBe(250);
  });

  test('unsubscribed logger stops receiving updates', () => {
    const market = new StockMarket();
    const logger = new StockLogger();

    market.subscribe(logger);
    market.setPrice('MSFT', 300);
    market.unsubscribe(logger);
    market.setPrice('MSFT', 310);

    expect(logger.log).toHaveLength(1);
  });

  test('multiple loggers each receive the same update', () => {
    const market = new StockMarket();
    const logger1 = new StockLogger();
    const logger2 = new StockLogger();

    market.subscribe(logger1);
    market.subscribe(logger2);
    market.setPrice('AMZN', 185);

    expect(logger1.log[0]).toEqual({ symbol: 'AMZN', price: 185 });
    expect(logger2.log[0]).toEqual({ symbol: 'AMZN', price: 185 });
  });
});
