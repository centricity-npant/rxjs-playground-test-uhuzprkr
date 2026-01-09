import { from, fromEvent, interval, of } from 'rxjs';
import {
  delay,
  exhaustMap,
  map,
  mergeMap,
  switchMap,
  take,
  tap,
} from 'rxjs/operators';
const observer = {
  next: (x) => console.log('Observer got a next value: ' + x),
  error: (err) => console.error('Observer got an error: ' + err),
  complete: () => console.log('Observer got a complete notification'),
};
let a = of(1, 2, 3, 4, 5, 6, 7);
a.pipe(
  map((e) => e * 2),
  take(4)
).subscribe((e) => console.log(`of operator  ${e}`));
// pipeable opeartor that is map dosnt change the existing observable
// console.log(a.subscribe((e) => console.log(e)));

let b = from([1, 2, 3, 4, 5, 6]);
b.subscribe((e) => console.log(`from operator  ${e * 2}`));
// console.log(b.subscribe((e) => console.log(e)));

const div = document.createElement('div');
div.textContent = 'Click Me';
div.id = 'myDiv';
div.className = 'box';
div.style.backgroundColor = 'lightblue';
div.style.padding = '10px';
div.style.cursor = 'pointer';
div.style.maxWidth = '60px';
document.body.appendChild(div);

function fakeApiCall(label) {
  return of(label).pipe(
    tap(() => console.log(`🚀 API started: ${label}`)),
    delay(2000),
    tap(() => console.log(`✅ API finished: ${label}`))
  );
}

const clicks = fromEvent(div, 'click')
  .pipe(
    map((_, i) => `Click ${i + 1}`),
    exhaustMap((label) => fakeApiCall(label)) // switch to mergemap, exhaustmap to check
  )
  .subscribe(observer);
