using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace TestEntranceExercise1
{
    public class Program
    {
        var builder = WebApplication.CreateBuilder(args);

        // Đăng ký Service vào DI Container
        // .NET Core hỗ trợ 3 vòng đời (Lifetimes) chính:
        builder.Services.AddScoped<IMessageService, EmailService>();
        var app = builder.Build();
    }
}