// What is a Subject? An RxJS Subject is a special type of Observable that allows values to be multicasted to many Observers. While plain Observables are unicast (each subscribed Observer owns an independent execution of the Observable), Subjects are multicast.
import { from, Subject } from 'rxjs';

const subject = new Subject<number>();

subject.subscribe({
  next: (v) => console.log(`observerA: ${v}`),
});
subject.subscribe({
  next: (v) => console.log(`observerB: ${v}`),
});

subject.next(1);
subject.next(2);

// Logs:
// observerA: 1
// observerB: 1
// observerA: 2
// observerB: 2
// ...................................................................................

subject.subscribe({
  next: (v) => console.log(`observerA: ${v}`),
});
subject.subscribe({
  next: (v) => console.log(`observerB: ${v}`),
});

const observable = from([1, 2, 3]);

observable.subscribe(subject); // You can subscribe providing a Subject
// With the approach above, we essentially just converted a unicast Observable execution to multicast, through the Subject. This demonstrates how Subjects are the only way of making any Observable execution be shared to multiple Observers.
// Logs:
// observerA: 1
// observerB: 1
// observerA: 2
// observerB: 2
// observerA: 3
// observerB: 3
// ...................................................................................

// One of the variants of Subjects is the BehaviorSubject, which has a notion of "the current value". It stores the latest value emitted to its consumers, and whenever a new Observer subscribes, it will immediately receive the "current value" from the BehaviorSubject.

import { BehaviorSubject } from 'rxjs';
const BehaSubject = new BehaviorSubject(0); // 0 is the initial value

BehaSubject.subscribe({
  next: (v) => console.log(`observerA: ${v}`),
});

BehaSubject.next(1);
BehaSubject.next(2);

BehaSubject.subscribe({
  next: (v) => console.log(`observerB: ${v}`),
});

BehaSubject.next(3);

// Logs
// observerA: 0
// observerA: 1
// observerA: 2
// observerB: 2
// observerA: 3
// observerB: 3
// ...................................................................................

// A ReplaySubject is similar to a BehaviorSubject in that it can send old values to new subscribers, but it can also record a part of the Observable execution

import { ReplaySubject } from 'rxjs';
const ReplSubject = new ReplaySubject(3); // buffer 3 values for new subscribers

ReplSubject.subscribe({
  next: (v) => console.log(`observerA: ${v}`),
});

ReplSubject.next(1);
ReplSubject.next(2);
ReplSubject.next(3);
ReplSubject.next(4);

ReplSubject.subscribe({
  next: (v) => console.log(`observerB: ${v}`),
});

ReplSubject.next(5);

// Logs:
// observerA: 1
// observerA: 2
// observerA: 3
// observerA: 4
// observerB: 2
// observerB: 3
// observerB: 4
// observerA: 5
// observerB: 5
// ...................................................................................

// The AsyncSubject is a variant where only the last value of the Observable execution is sent to its observers, and only when the execution completes.

import { AsyncSubject } from 'rxjs';
const AsynSubject = new AsyncSubject();

AsynSubject.subscribe({
  next: (v) => console.log(`observerA: ${v}`),
});

AsynSubject.next(1);
AsynSubject.next(2);
AsynSubject.next(3);
AsynSubject.next(4);

AsynSubject.subscribe({
  next: (v) => console.log(`observerB: ${v}`),
});

AsynSubject.next(5);
AsynSubject.complete();

// Logs:
// observerA: 5
// observerB: 5
// ...................................................................................
