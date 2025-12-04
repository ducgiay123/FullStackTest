using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace TestEntranceExercise1
{
    public interface IMessageService
    {
        string GetMessage();
    }

    public class EmailService : IMessageService
    {
        public string GetMessage() => "Email sent!";
    }
}