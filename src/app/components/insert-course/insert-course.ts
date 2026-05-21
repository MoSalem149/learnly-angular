import { ChangeDetectorRef, Component, inject, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CategoriesService } from '../../services/categories.service';
import { CoursesService } from '../../services/courses.service';
import { ICategory } from '../../models/category.model';
import { ICourse } from '../../models/course.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-insert-course',
  imports: [FormsModule],
  templateUrl: './insert-course.html',
  styleUrl: './insert-course.css',
})
export class InsertCourseComponent implements OnDestroy {
  private categoriesService = inject(CategoriesService);
  private coursesService = inject(CoursesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  courseId: string | null = null;

  categories = signal<ICategory[]>([]);
  course: ICourse = {
    id: '',
    title: '',
    instructor: '',
    price: 0,
    seats: 0,
    image: '',
    catId: '',
    category: '',
  };
  isLoading: boolean = false;
  isSubmitting: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  private categoriesSub: Subscription | null = null;
  private courseSub: Subscription | null = null;
  private submitSub: Subscription | null = null;

  ngOnInit(): void {
    this.courseId = this.route.snapshot.paramMap.get('id');

    if (this.courseId) {
      this.isLoading = true;
    }

    this.categoriesSub = this.categoriesService.getAllCategories().subscribe({
      next: (cats) => {
        this.categories.set(cats);
        this.cdr.detectChanges();

        if (this.courseId) {
          this.courseSub = this.coursesService.getCourseByID(this.courseId).subscribe({
            next: (res) => {
              if (res && res.id) {
                this.course = { ...res, catId: String(res.catId) };
              } else {
                this.errorMessage = 'Course not found. It may have been deleted.';
              }
              this.isLoading = false;
              this.cdr.detectChanges();
            },
            error: () => {
              this.errorMessage = 'Failed to load course. Please try again.';
              this.isLoading = false;
              this.cdr.detectChanges();
            },
          });
        }
      },
      error: () => {
        this.errorMessage = 'Failed to load categories. Please try again.';
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  get id(): string | null {
    return this.courseId;
  }

  onCategoryChange(): void {
    const selectedCat = this.categories().find((c) => String(c.id) === String(this.course.catId));
    if (selectedCat) {
      this.course.category = selectedCat.name;
    }
  }

  onSubmit(): void {
    if (this.isSubmitting) return;

    if (!this.course.catId || this.course.catId === 'undefined' || this.course.catId === '') {
      this.errorMessage = 'Please select a category.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const action$ = this.courseId
      ? this.coursesService.updateCourse(this.courseId, this.course)
      : this.coursesService.addCourse(this.course);

    this.submitSub = action$.subscribe({
      next: () => {
        this.successMessage = this.courseId
          ? 'Course updated successfully!'
          : 'Course added successfully!';
        this.isSubmitting = false;
        this.cdr.detectChanges();
        setTimeout(() => this.router.navigate(['/courses']), 1500);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = this.courseId
          ? 'Failed to update course. Please try again.'
          : 'Failed to add course. Please try again.';
        this.isSubmitting = false;
        this.cdr.detectChanges();
      },
    });
  }

  ngOnDestroy(): void {
    this.categoriesSub?.unsubscribe();
    this.courseSub?.unsubscribe();
    this.submitSub?.unsubscribe();
  }
}
