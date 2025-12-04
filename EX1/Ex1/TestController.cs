using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace TestEntranceExercise1
{
    public class TestController
    {
        [ApiController]
        [Route("[controller]")]
        public class NotificationController : ControllerBase
        {
            private readonly IMessageService _messageService;

            // DI Container sẽ tự động tìm implementation của IMessageService và đưa vào đây
            public NotificationController(IMessageService messageService)
            {
                _messageService = messageService;
            }

            [HttpGet]
            public IActionResult Get()
            {
                return Ok(_messageService.GetMessage());
            }
        }
    }
}