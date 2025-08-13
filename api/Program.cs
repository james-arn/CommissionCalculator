
namespace FCamara.CommissionCalculator
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            
            // Add CORS - production-ready configuration
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowedOrigins",
                    policy => 
                    {
                        if (builder.Environment.IsDevelopment())
                        {
                            // Development: Allow localhost
                            policy.WithOrigins("http://localhost:3000", "https://localhost:3000")
                                  .AllowAnyMethod()
                                  .AllowAnyHeader();
                        }
                        else
                        {
                            // Production: Add specific domains only
                            var allowedOrigins = builder.Configuration.GetSection("AllowedOrigins").Get<string[]>() 
                                               ?? new[] { "https://yourdomain.com" };
                            policy.WithOrigins(allowedOrigins)
                                  .WithMethods("POST")
                                  .WithHeaders("Content-Type");
                        }
                    });
            });

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();
            
            // Enable CORS
            app.UseCors("AllowedOrigins");

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
