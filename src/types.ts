/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Work' | 'Travel' | 'Consulting';
}

export interface JobVacancy {
  id: string;
  title: string;
  country: string;
  salary: string;
  benefits: string[];
  eligibility: string;
  processingTime: string;
  urgent?: boolean;
}

export interface Country {
  id: string;
  name: string;
  flag: string;
  image: string;
  visaTypes: string[];
  avgSalary: string;
  processingTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  rating: number;
  content: string;
  visaType: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
