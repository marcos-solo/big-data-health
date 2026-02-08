import os
import logging
from pyspark.sql import SparkSession
from pyspark.sql.functions import count, col, desc

# Initialize logger
logger = logging.getLogger(__name__)

class SparkProcessor:
    _spark = None

    def __init__(self):
        if SparkProcessor._spark is None:
            SparkProcessor._spark = SparkSession.builder \
                .appName("HealthBigDataAnalytics") \
                .config("spark.driver.bindAddress", "127.0.0.1") \
                .getOrCreate()
        self.spark = SparkProcessor._spark
        self.data_path = os.path.join(os.path.dirname(__file__), "big_data_health.csv")

    def analyze_disease_trends(self):
        """Analyzes which diseases are most common in the big dataset."""
        try:
            if not os.path.exists(self.data_path):
                return {"error": "Big data file not found."}

            df = self.spark.read.csv(self.data_path, header=True, inferSchema=True)
            
            # Count diseases
            analysis = df.groupBy("disease").agg(count("*").alias("count")) \
                .orderBy(desc("count")) \
                .limit(10)
            
            result = analysis.collect()
            return [row.asDict() for row in result]
        except Exception as e:
            logger.error(f"Spark analysis error: {str(e)}")
            return {"error": str(e)}

    def analyze_age_demographics(self):
        """Analyzes disease distribution across age groups."""
        try:
            if not os.path.exists(self.data_path):
                return {"error": "Big data file not found."}

            df = self.spark.read.csv(self.data_path, header=True, inferSchema=True)
            
            # Simple age grouping
            demographics = df.select("age", "disease") \
                .withColumn("age_group", (col("age") / 10).cast("int") * 10) \
                .groupBy("age_group").count() \
                .orderBy("age_group")
            
            result = demographics.collect()
            return [row.asDict() for row in result]
        except Exception as e:
            logger.error(f"Spark demographics error: {str(e)}")
            return {"error": str(e)}

    def stop(self):
        self.spark.stop()
