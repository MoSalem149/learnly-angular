import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  signal,
} from '@angular/core';
import { ICourse } from '../../models/course.model';
import { CurrencyPipe, NgClass } from '@angular/common';
import { DisableAfterClickDirective } from '../../directives/disable-after-click';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { CoursesService } from '../../services/courses.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { getTopicImage } from '../course-details/course-details';

@Component({
  selector: 'app-courses',
  imports: [NgClass, DisableAfterClickDirective, DiscountPipe, CurrencyPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class CoursesComponent implements OnInit, OnChanges, OnDestroy {
  private coursesService = inject(CoursesService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  @Input('sentCatId') receivedCatId: string = '0';
  @Output() onTotalPriceChanged = new EventEmitter<number>();

  discountValue: number = 20;
  courses = signal<ICourse[]>([]);
  filteredCourses = signal<ICourse[]>([]);
  registeredCounts: Map<string, number> = new Map();
  successMessage: string = '';
  isLoading: boolean = true;
  isLoaded: boolean = false;

  // Delete modal
  showDeleteModal: boolean = false;
  courseToDelete: ICourse | null = null;

  private allCoursesSub: Subscription | null = null;
  private deleteSub: Subscription | null = null;

  ngOnInit(): void {
    this.allCoursesSub = this.coursesService.getAllCourses().subscribe({
      next: (res) => {
        const valid = res.filter((c) => !!c.id).map((c) => ({ ...c, image: getTopicImage(c) }));
        this.courses.set(valid);
        this.applyFilter(valid);
        this.isLoading = false;
        this.isLoaded = true;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.isLoaded = true;
        this.cdr.detectChanges();
      },
    });
  }

  ngOnChanges(): void {
    if (!this.isLoaded) return;
    this.applyFilter(this.courses());
    this.cdr.detectChanges();
  }

  private applyFilter(all: ICourse[]): void {
    if (!this.receivedCatId || this.receivedCatId === '0') {
      this.filteredCourses.set(all);
    } else {
      this.filteredCourses.set(all.filter((c) => String(c.catId) === String(this.receivedCatId)));
    }
  }

  getCourseImage(course: ICourse): string {
    return getTopicImage(course);
  }

  register(course: ICourse): void {
    if (course.seats > 0) {
      this.filteredCourses.update((list) =>
        list.map((c) => (c.id === course.id ? { ...c, seats: c.seats - 1 } : c)),
      );
      this.courses.update((list) =>
        list.map((c) => (c.id === course.id ? { ...c, seats: c.seats - 1 } : c)),
      );
      const count = (this.registeredCounts.get(course.id) || 0) + 1;
      this.registeredCounts.set(course.id, count);
      this.calculateTotal();
    }
  }

  calculateTotal(): void {
    let total = 0;
    const all = this.courses();
    this.registeredCounts.forEach((count, courseId) => {
      const course = all.find((c) => c.id === courseId);
      if (course) {
        const discounted = course.price - (course.price * this.discountValue) / 100;
        total += discounted * count;
      }
    });
    this.onTotalPriceChanged.emit(total);
  }

  goToDetails(id: string): void {
    this.router.navigate(['/course', id]);
  }

  editCourse(id: string): void {
    this.router.navigate(['/insertcourse', id]);
  }

  openDeleteModal(course: ICourse): void {
    this.courseToDelete = course;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.courseToDelete = null;
    this.showDeleteModal = false;
  }

  confirmDelete(): void {
    if (!this.courseToDelete) return;
    const course = this.courseToDelete;
    this.showDeleteModal = false;
    this.courseToDelete = null;

    this.deleteSub = this.coursesService.deleteCourse(course.id).subscribe({
      next: () => {
        this.courses.set(this.courses().filter((c) => c.id !== course.id));
        this.filteredCourses.set(this.filteredCourses().filter((c) => c.id !== course.id));
        this.successMessage = `"${course.title}" deleted successfully.`;
        this.cdr.detectChanges();
        setTimeout(() => {
          this.successMessage = '';
          this.cdr.detectChanges();
        }, 3000);
      },
      error: (err) => console.error(err),
    });
  }

  ngOnDestroy(): void {
    this.allCoursesSub?.unsubscribe();
    this.deleteSub?.unsubscribe();
  }
}
