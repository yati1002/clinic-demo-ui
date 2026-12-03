import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { VisitService } from './visit.service';

@Component({
  selector: 'app-visit-form',
  templateUrl: './visit-form.component.html'
})
export class VisitFormComponent {
  visitTypes = ['Annual Exam', 'Follow-up', 'Procedure', 'Consult'];
  plans = ['BCBS-PPO', 'AETNA-HMO', 'CIGNA-PPO', 'MEDICARE-B', 'UHC-CHOICE', 'SELF-PAY'];
  saved = false;

  form = this.fb.group({
    patientId: ['', Validators.required],
    visitType: ['', Validators.required],
    planCode: ['']
  });

  constructor(private fb: FormBuilder, private visits: VisitService) {}

  submit(): void {
    if (this.form.invalid) {
      return;
    }
    const { patientId, visitType, planCode } = this.form.value;
    this.visits.createVisit({ patientId, visitType, planCode }).subscribe(() => {
      this.saved = true;
      this.form.reset();
    });
  }
}
