import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../services/post/post.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent implements OnInit {
  myForm: FormGroup;
  loading = false;
  errMsj: string;

  constructor(
    private fb: FormBuilder,
    private postService: PostService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.myForm = this.fb.group({
      title: ['', [Validators.required]],
      body: ['', [Validators.required]],
      userId: [1, [Validators.required,Validators.pattern(/^[0-9]+$/)]],
    });
  }

  get title() { return this.myForm.get('title'); }
  get body() { return this.myForm.get('body'); }
  get userId() { return this.myForm.get('userId'); }

  submitHandler(): void {
    this.loading = true;
    this.errMsj = null;
    const formValue = { ...this.myForm.value, userId: Number(this.myForm.value.userId) };

    this.postService.createPost(formValue).subscribe(
      data => {
        console.log('post creado: ', data);
        this.loading = false;
        this.router.navigate(['../index'], { relativeTo: this.route });
      },
      err => {
        console.log(err);
        this.loading = false;
        this.errMsj = err.error?.message || 'No se pudo crear el post';
      }
    );
  }

}
