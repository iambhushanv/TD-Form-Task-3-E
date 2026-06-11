import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TD-Form-Task-3-E';

  @ViewChild('jobForm') jobForm !: NgForm

  constructor(
    private _matSnackBar : MatSnackBar
  ){}

  
   skillArr = [
      'HTML', 'CSS', 'JavaScript', 'Angular'
    ]
  onAdd(){
    
   console.log(this.jobForm.value);
   console.log(this.jobForm);

   if(this.jobForm.invalid){
    this.jobForm.form.markAllAsTouched()
    return
   }else{
    this.jobForm.reset()
        this._matSnackBar.open('Job Application Form is subbmited successfully !!!', 'close',{
      duration : 3000,
      horizontalPosition : 'left',
      verticalPosition : 'top'
    })

   } 
  }

}
