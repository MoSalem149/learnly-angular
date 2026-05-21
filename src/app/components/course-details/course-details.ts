import { ChangeDetectorRef, Component, inject, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { ICourse } from '../../models/course.model';
import { CurrencyPipe } from '@angular/common';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink, CurrencyPipe, DiscountPipe],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetailsComponent implements OnDestroy {
  private coursesService = inject(CoursesService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  course: ICourse | null = null;
  isLoading: boolean = true;
  hasError: boolean = false;
  discountValue: number = 20;

  private courseSub: Subscription | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.hasError = true;
      this.isLoading = false;
      return;
    }

    this.isLoading = true;
    this.courseSub = this.coursesService.getCourseByID(id).subscribe({
      next: (res) => {
        if (res && res.id) {
          this.course = res;
        } else {
          this.hasError = true;
        }
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  getCourseImage(course: ICourse): string {
    return getTopicImage(course);
  }

  ngOnDestroy(): void {
    this.courseSub?.unsubscribe();
  }
}

export function getTopicImage(course: { title: string; category: string; image?: string }): string {
  const title = course.title?.toLowerCase() ?? '';
  const cat = course.category?.toLowerCase() ?? '';

  if (title.includes('angular'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg';
  if (title.includes('react'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg';
  if (title.includes('python'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg';
  if (title.includes('figma'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg';
  if (title.includes('machine learning') || title.includes('ml'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg';
  if (title.includes('pandas') || (title.includes('data') && title.includes('anal')))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg';
  if (title.includes('ui') || title.includes('ux') || title.includes('design mastery'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg';
  if (title.includes('digital marketing') || title.includes('social media'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg';
  if (title.includes('business strategy') || title.includes('business'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg';

  if (cat.includes('programming'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg';
  if (cat.includes('design'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg';
  if (cat.includes('marketing'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg';
  if (cat.includes('business'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg';
  if (cat.includes('data'))
    return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg';

  return `https://picsum.photos/seed/${encodeURIComponent(course.title)}/600/340`;
}
