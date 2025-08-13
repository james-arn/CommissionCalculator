using Microsoft.AspNetCore.Mvc;

namespace FCamara.CommissionCalculator.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CommisionController : ControllerBase
    {
        [ProducesResponseType(typeof(CommissionCalculationResponse), 200)]
        [HttpPost]
        public IActionResult Calculate(CommissionCalculationRequest calculationRequest)
        {
            // Business rules from README:
            // FCamara: 20% Local, 35% Foreign
            // Competitor: 2% Local, 7.55% Foreign
            
            var localSalesAmount = calculationRequest.LocalSalesCount * calculationRequest.AverageSaleAmount;
            var foreignSalesAmount = calculationRequest.ForeignSalesCount * calculationRequest.AverageSaleAmount;
            
            // FCamara commissions
            var fcamaraLocalCommission = localSalesAmount * 0.20m;
            var fcamaraForeignCommission = foreignSalesAmount * 0.35m;
            var totalFcamaraCommission = fcamaraLocalCommission + fcamaraForeignCommission;
            
            // Competitor commissions  
            var competitorLocalCommission = localSalesAmount * 0.02m;
            var competitorForeignCommission = foreignSalesAmount * 0.0755m;
            var totalCompetitorCommission = competitorLocalCommission + competitorForeignCommission;
            
            return Ok(new CommissionCalculationResponse() { 
                FCamaraCommissionAmount = totalFcamaraCommission,
                CompetitorCommissionAmount = totalCompetitorCommission
            });
        }
    }

    public class CommissionCalculationRequest
    {
        public int LocalSalesCount { get; set; }
        public int ForeignSalesCount { get; set; }
        public decimal AverageSaleAmount { get; set; }
    }

    public class CommissionCalculationResponse
    {
        public decimal FCamaraCommissionAmount { get; set; }

        public decimal CompetitorCommissionAmount { get; set; }
    }
}
