import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import {
  selectTotalOfNewCarRepairs,
  selectTotalOfInProgressCarRepairs,
  selectTotalOfDoneCarRepairs,
  selectIsFetching,
  selectHasFetched,
} from '../selectors/car-repairs.selectors';

@Component({
  selector: 'app-car-repairs-dashboard',
  templateUrl: './car-repairs-dashboard.component.html',
  styleUrls: ['./car-repairs-dashboard.component.css'],
})
export class CarRepairsDashboardComponent {
  public totalNew$: Observable<number> = this.store.select(selectTotalOfNewCarRepairs);
  public totalInProgress$: Observable<number> = this.store.select(selectTotalOfInProgressCarRepairs);
  public totalDone$: Observable<number> = this.store.select(selectTotalOfDoneCarRepairs);
  public isFetching$: Observable<boolean> = this.store.select(selectIsFetching);
  public hasFetched$: Observable<boolean> = this.store.select(selectHasFetched);

  constructor(private store: Store) {}
}
