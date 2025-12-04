using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Exercise2.Entities
{
    public class Student
    {
        public string Name { get; set; } = string.Empty; 
        public Score Scores { get; set; } = new();      
        public Student()
        {
           
        }
        public Student(string name)
        {
            this.Name = name;
        }

        public Student(string name, Score scores)
        {
            this.Name = name;
            this.Scores = scores;
        }
        // write me avarage function for score
        public float AverageScore()
        {
            return (Scores.Math + Scores.Physic + Scores.Chemistry) / 3;
        }
    }
}
