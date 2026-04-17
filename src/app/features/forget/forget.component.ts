import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from "@angular/forms";
import { AuthService } from '../../core/auth/services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-forget',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forget.component.html',
  styleUrl: './forget.component.css',
})
export class ForgetComponent {

  private readonly authService= inject(AuthService)
  private readonly router=inject(Router)
  step=signal<number>(1)

  email:FormControl =new FormControl("", [Validators.required , Validators.email]);
  code:FormControl =new FormControl("", [Validators.required , Validators.pattern(/^[0-9]{6}$/)]);
  newPass:FormControl =new FormControl("", [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]);

  submitEmail(e:Event):void{
    e.preventDefault()
    if(this.email.valid){
      const data={ email:this.email.value } //object that send to api
      this.authService.forgetPassword(data).subscribe({
        next:(res)=>{
          console.log(res)
          if(res.statusMsg==="success"){
            this.step.set(2)
          }
        },
        error:(err)=>{
          console.log(err)
        }
      })
    }
  }

  submitCode(e:Event):void{
    e.preventDefault()
    if(this.code.valid){
      const data={ resetCode:this.code.value } //object that send to api
      this.authService.verifyCode(data).subscribe({
        next:(res)=>{
          console.log(res)
          if(res.status==="Success"){
            this.step.set(3)
          }
        },
        error:(err)=>{
          console.log(err)
        }
      })
    }
  }

  submitPass(e:Event):void{
    e.preventDefault()
    if(this.newPass.valid){
      const data={ 
        email:this.email.value,
        newPassword:this.newPass.value 
      } //object that send to api
       this.authService.resetPassword(data).subscribe({
        next:(res)=>{
          console.log(res)
          this.router.navigate(['/login'])
        },
        error:(err)=>{
          console.log(err)
        }
      })
      
    }
  }

  stepUpdate():void{
    this.step.set(1)
  }
}
